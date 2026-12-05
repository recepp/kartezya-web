package main

import (
	"bytes"
	"context"
	"encoding/json"
	"io"
	"log"
	"net"
	"net/http"
	"os"
	"os/signal"
	"path/filepath"
	"runtime"
	"strings"
	"sync"
	"syscall"
	"time"
)

// ──────────────────────────────────────────────
// Sabitler
// ──────────────────────────────────────────────

const (
	maxBodyBytes   = 4 << 10 // 4 KB – istek gövdesi üst sınırı
	telegramAPIURL = "https://api.telegram.org/bot"
	serverPort     = ":8080"
	rateLimitMax   = 5                // IP başına pencere içi en fazla istek
	rateLimitWin   = 10 * time.Minute // Rate-limit zaman penceresi
)

// ──────────────────────────────────────────────
// Basit IP bazlı rate limiter (sıfır dış bağımlılık)
// ──────────────────────────────────────────────

type ipRateLimiter struct {
	mu       sync.Mutex
	attempts map[string][]time.Time
}

var contactLimiter = &ipRateLimiter{
	attempts: make(map[string][]time.Time),
}

func (rl *ipRateLimiter) allow(ip string) bool {
	now := time.Now()
	cutoff := now.Add(-rateLimitWin)

	rl.mu.Lock()
	defer rl.mu.Unlock()

	// Bellek büyümesini önlemek için eski kayıtları temizle
	if len(rl.attempts) > 512 {
		for k, times := range rl.attempts {
			if len(times) == 0 || times[len(times)-1].Before(cutoff) {
				delete(rl.attempts, k)
			}
		}
	}

	times := rl.attempts[ip]
	n := 0
	for _, ts := range times {
		if ts.After(cutoff) {
			times[n] = ts
			n++
		}
	}
	times = times[:n]
	if len(times) >= rateLimitMax {
		rl.attempts[ip] = times
		return false
	}
	rl.attempts[ip] = append(times, now)
	return true
}

func clientIP(r *http.Request) string {
	if xff := r.Header.Get("X-Forwarded-For"); xff != "" {
		if idx := strings.IndexByte(xff, ','); idx != -1 {
			return strings.TrimSpace(xff[:idx])
		}
		return strings.TrimSpace(xff)
	}
	if xri := r.Header.Get("X-Real-IP"); xri != "" {
		return strings.TrimSpace(xri)
	}
	host, _, err := net.SplitHostPort(r.RemoteAddr)
	if err != nil {
		return r.RemoteAddr
	}
	return host
}

// ──────────────────────────────────────────────
// Bellek havuzu – her istek için sıfır alloc
// ──────────────────────────────────────────────

var bufPool = sync.Pool{
	New: func() any { return new(bytes.Buffer) },
}

// ──────────────────────────────────────────────
// Telegram istemcisi – tek, yeniden kullanılan bağlantı
// ──────────────────────────────────────────────

var telegramClient = &http.Client{
	Timeout: 8 * time.Second,
	Transport: &http.Transport{
		MaxIdleConns:    1,
		IdleConnTimeout: 60 * time.Second,
		// DNS önbelleği Telegram için yeterli
		DisableCompression: false,
	},
}

// ──────────────────────────────────────────────
// İstek / yanıt tipleri
// ──────────────────────────────────────────────

type contactReq struct {
	FirstName string `json:"firstName"`
	LastName  string `json:"lastName"`
	Phone     string `json:"phone"`
	Email     string `json:"email"`
	Topic     string `json:"topic"`
	Message   string `json:"message"`
	Website   string `json:"website"` // Honeypot alanı – botlar doldurursa sessizce yutulur
}

// ──────────────────────────────────────────────
// main
// ──────────────────────────────────────────────

func main() {
	// Çekirdek sayısını 1'e sabitle – küçük sunucularda GC baskısını düşürür.
	// Birden fazla çekirdeğiniz ve yüksek trafiğiniz varsa bu satırı silin.
	runtime.GOMAXPROCS(1)

	port := os.Getenv("PORT")
	if port == "" {
		port = serverPort
	} else if !strings.HasPrefix(port, ":") {
		port = ":" + port
	}

	mux := http.NewServeMux()

	// --- Statik dosya sunucusu (güvenlik, önbellek ve dizin listeleme korumasıyla) ---
	fs := http.FileServer(noDirListingFS{http.Dir("./static")})
	mux.Handle("/", withCacheHeaders(fs))

	// --- API: iletişim formu ---
	mux.HandleFunc("/api/contact", handleContact)

	srv := &http.Server{
		Addr:    port,
		Handler: withSecurityHeaders(mux),

		// Saldırı / yavaş istemciye karşı zaman aşımları
		ReadHeaderTimeout: 5 * time.Second,
		ReadTimeout:       10 * time.Second,
		WriteTimeout:      10 * time.Second,
		IdleTimeout:       60 * time.Second,

		// Her bağlantı için ~4 KB yığın yerine varsayılanı kullan
		// (net/http zaten verimli)
	}

	// Graceful shutdown
	quit := make(chan os.Signal, 1)
	signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)

	go func() {
		log.Printf("Sunucu başladı → http://localhost%s", port)
		if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			log.Fatalf("Sunucu hatası: %v", err)
		}
	}()

	<-quit
	log.Println("Kapatılıyor...")

	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()
	if err := srv.Shutdown(ctx); err != nil {
		log.Fatalf("Zorla kapatma: %v", err)
	}
	log.Println("Sunucu temiz kapandı.")
}

func withSecurityHeaders(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		h := w.Header()
		h.Set("X-Content-Type-Options", "nosniff")
		h.Set("X-Frame-Options", "SAMEORIGIN")
		h.Set("Referrer-Policy", "strict-origin-when-cross-origin")
		h.Set("Permissions-Policy", "geolocation=(), microphone=(), camera=()")
		next.ServeHTTP(w, r)
	})
}

type noDirListingFS struct {
	fs http.FileSystem
}

func (n noDirListingFS) Open(name string) (http.File, error) {
	f, err := n.fs.Open(name)
	if err != nil {
		return nil, err
	}
	stat, err := f.Stat()
	if err != nil {
		f.Close()
		return nil, err
	}
	if stat.IsDir() {
		indexPath := filepath.ToSlash(filepath.Join(name, "index.html"))
		if indexFile, err := n.fs.Open(indexPath); err != nil {
			f.Close()
			return nil, os.ErrNotExist
		} else {
			indexFile.Close()
		}
	}
	return f, nil
}

func withCacheHeaders(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if strings.HasPrefix(r.URL.Path, "/assets/") {
			w.Header().Set("Cache-Control", "public, max-age=604800")
		} else if strings.HasSuffix(r.URL.Path, ".html") || r.URL.Path == "/" {
			w.Header().Set("Cache-Control", "no-cache")
		}
		next.ServeHTTP(w, r)
	})
}

// ──────────────────────────────────────────────
// /api/contact handler
// ──────────────────────────────────────────────

func handleContact(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		jsonError(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	if !contactLimiter.allow(clientIP(r)) {
		jsonError(w, "Çok fazla istek gönderildi, lütfen daha sonra tekrar deneyin", http.StatusTooManyRequests)
		return
	}

	// Gövdeyi sınırla – büyük yükleri reddet
	r.Body = http.MaxBytesReader(w, r.Body, maxBodyBytes)

	var req contactReq
	dec := json.NewDecoder(r.Body)
	dec.DisallowUnknownFields()
	if err := dec.Decode(&req); err != nil {
		jsonError(w, "Geçersiz istek gövdesi", http.StatusBadRequest)
		return
	}

	// Honeypot doluysa bot isteğidir; Telegram'a göndermeden başarılı dön
	if strings.TrimSpace(req.Website) != "" {
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		io.WriteString(w, `{"status":"success","message":"Mesaj başarıyla gönderildi"}`)
		return
	}

	req.FirstName = strings.TrimSpace(req.FirstName)
	req.LastName = strings.TrimSpace(req.LastName)
	req.Phone = strings.TrimSpace(req.Phone)
	req.Email = strings.TrimSpace(req.Email)
	req.Topic = strings.TrimSpace(req.Topic)
	req.Message = strings.TrimSpace(req.Message)

	if req.FirstName == "" || req.LastName == "" ||
		req.Phone == "" || req.Email == "" || req.Message == "" {
		jsonError(w, "Tüm alanlar zorunludur", http.StatusBadRequest)
		return
	}

	token := os.Getenv("TELEGRAM_BOT_TOKEN")
	chatID := os.Getenv("TELEGRAM_CHAT_ID")
	if token == "" || chatID == "" {
		log.Println("UYARI: Telegram ortam değişkenleri tanımlı değil")
		jsonError(w, "Telegram entegrasyonu yapılandırılmamış", http.StatusInternalServerError)
		return
	}

	msg := buildMessage(req)
	if err := sendTelegram(token, chatID, msg); err != nil {
		log.Printf("Telegram gönderim hatası: %v", err)
		jsonError(w, "Mesaj gönderilemedi", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	io.WriteString(w, `{"status":"success","message":"Mesaj başarıyla gönderildi"}`)
}

// ──────────────────────────────────────────────
// Yardımcı: Telegram mesajı oluştur (sıfır fmt alloc)
// ──────────────────────────────────────────────

func escapeMarkdown(s string) string {
	var sb strings.Builder
	sb.Grow(len(s) + 8)
	for i := 0; i < len(s); i++ {
		switch s[i] {
		case '_', '*', '`', '[':
			sb.WriteByte('\\')
		}
		sb.WriteByte(s[i])
	}
	return sb.String()
}

func buildMessage(req contactReq) string {
	var sb strings.Builder
	sb.Grow(256) // tipik mesaj boyutu için ön-ayır
	sb.WriteString("📩 *Yeni İletişim Formu*\n\n")
	sb.WriteString("*Ad Soyad:* ")
	sb.WriteString(escapeMarkdown(req.FirstName))
	sb.WriteByte(' ')
	sb.WriteString(escapeMarkdown(req.LastName))
	sb.WriteString("\n*Telefon:* ")
	sb.WriteString(escapeMarkdown(req.Phone))
	sb.WriteString("\n*E-posta:* ")
	sb.WriteString(escapeMarkdown(req.Email))
	if req.Topic != "" {
		sb.WriteString("\n*Konu:* ")
		sb.WriteString(escapeMarkdown(req.Topic))
	}
	sb.WriteString("\n\n*Mesaj:*\n")
	sb.WriteString(escapeMarkdown(req.Message))
	return sb.String()
}

// ──────────────────────────────────────────────
// Yardımcı: Telegram API çağrısı (havuzdan buffer)
// ──────────────────────────────────────────────

func sendTelegram(token, chatID, text string) error {
	buf := bufPool.Get().(*bytes.Buffer)
	buf.Reset()
	defer bufPool.Put(buf)

	payload := struct {
		ChatID    string `json:"chat_id"`
		Text      string `json:"text"`
		ParseMode string `json:"parse_mode"`
	}{chatID, text, "Markdown"}

	if err := json.NewEncoder(buf).Encode(payload); err != nil {
		return err
	}

	resp, err := telegramClient.Post(
		telegramAPIURL+token+"/sendMessage",
		"application/json",
		bytes.NewReader(buf.Bytes()),
	)
	if err != nil {
		return err
	}
	defer resp.Body.Close()
	io.Copy(io.Discard, resp.Body) // bağlantıyı serbest bırak

	if resp.StatusCode != http.StatusOK {
		return &telegramErr{resp.StatusCode}
	}
	return nil
}

// ──────────────────────────────────────────────
// Yardımcı: JSON hata yanıtı
// ──────────────────────────────────────────────

func jsonError(w http.ResponseWriter, msg string, code int) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(code)
	io.WriteString(w, `{"error":"`+msg+`"}`)
}

// ──────────────────────────────────────────────
// Özel hata tipi (fmt bağımlılığını kaldırır)
// ──────────────────────────────────────────────

type telegramErr struct{ code int }

func (e *telegramErr) Error() string {
	var sb strings.Builder
	sb.WriteString("telegram API HTTP ")
	// itoa yerine elle dönüştür – sıfır alloc
	writeInt(&sb, e.code)
	return sb.String()
}

func writeInt(sb *strings.Builder, n int) {
	if n == 0 {
		sb.WriteByte('0')
		return
	}
	var buf [10]byte
	i := len(buf)
	for n > 0 {
		i--
		buf[i] = byte('0' + n%10)
		n /= 10
	}
	sb.Write(buf[i:])
}
