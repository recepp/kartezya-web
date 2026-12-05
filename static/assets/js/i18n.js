/* ==========================================================================
   Kartezya Internationalization (i18n) - EN / TR
   ========================================================================== */

(function () {
    const STORAGE_KEY = 'kartezya_lang';
    const SUPPORTED_LANGS = ['en', 'tr'];
    const DEFAULT_LANG = 'en';

    const translations = {
        en: {
            // Meta
            'meta.index.title': 'Kartezya - Technology Products and Solutions',
            'meta.index.description': 'Kartezya offers agile software solutions, big data consulting, architecture design, and content management systems.',
            'meta.about.title': 'About Us - Kartezya',
            'meta.about.description': 'With 15+ years of enterprise software engineering experience, Kartezya delivers secure, scalable architectures, big data systems, and SLA-backed IT solutions.',
            'meta.services.title': 'Services - Kartezya',
            'meta.services.description': 'Kartezya offers consulting, project management, infrastructure, and digital transformation services.',
            'meta.contact.title': 'Contact - Kartezya',
            'meta.contact.description': 'Get in touch with Kartezya. Find our offices at Buyaka Business Towers Istanbul, or leave a message.',
            'meta.serviceConsulting.title': 'Consulting Services - Kartezya',
            'meta.serviceConsulting.description': 'At Kartezya Technology, we offer expert consulting services across architecture, software development, and big data.',
            'meta.serviceDigital.title': 'Digital Transformation - Kartezya',
            'meta.serviceDigital.description': 'Optimize business processes, enhance customer satisfaction, and create an innovative culture with Kartezya Digital Transformation.',
            'meta.serviceInfrastructure.title': 'Infrastructure Services - Kartezya',
            'meta.serviceInfrastructure.description': 'Design secure, fast, and scalable infrastructures for 24/7 operations, cloud integrations, and big data loads.',
            'meta.serviceProject.title': 'Project Management - Kartezya',
            'meta.serviceProject.description': 'End-to-end IT project management solutions by Kartezya, adopting Agile, Waterfall, and hybrid methodologies.',
            'meta.projectHr.title': 'Kartezya HR - HR Management System - Kartezya',
            'meta.projectHr.description': 'Manage your employees, departments, leave requests, expenses, and corporate events easily with Kartezya HR Management System.',
            'meta.projectKspeaker.title': 'KSpeaker - AI English Speaking Partner - Kartezya',
            'meta.projectKspeaker.description': 'Learn and practice English speaking skills in a natural way with KSpeaker, an AI-powered conversational partner app developed by Kartezya.',
            'meta.careers.title': 'Open Positions & Careers - Kartezya',
            'meta.careers.description': 'Explore career opportunities at Kartezya Technology and submit a general application to join our agile software team.',
            'meta.privacy.title': 'Privacy Policy & KVKK Notice - Kartezya',
            'meta.privacy.description': 'Learn how Kartezya Technology collects, processes, and protects your personal data under KVKK (Law No. 6698).',
            'meta.terms.title': 'Terms of Use - Kartezya',
            'meta.terms.description': 'Terms and conditions governing the use of the Kartezya Technology website and digital services.',

            // Navigation & Common
            'nav.home': 'Home',
            'nav.about': 'About Us',
            'nav.services': 'Services',
            'nav.projects': 'Products',
            'nav.contact': 'Contact',
            'nav.openMenu': 'Open Menu',
            'nav.closeMenu': 'Close Menu',
            'nav.langSwitcher': 'Language selection',

            'common.freeConsultation': 'Book a Free Consultation',
            'common.ourServices': 'Our Services',
            'common.moreDetails': 'More details',
            'common.seeAllServices': 'See All Services',
            'common.openPositions': 'Open Positions',
            'common.contactUs': 'Contact Us',
            'common.otherServices': 'Other Services',
            'common.needHelp': 'Do you need help?',
            'common.needHelpDesc': 'If you need any help, please feel free to contact us.',
            'common.whatClientsSay': 'WHAT CLIENTS SAY',
            'common.hearGlobalClients': 'Hear What Our Global Clients Say',
            'testimonials.t1.quote': '“Kartezya’s software architecture and big data consultancy helped us modernize our core systems without disrupting daily operations. Their agile approach and clear communication stood out at every milestone.”',
            'testimonials.t1.author': 'IT Director',
            'testimonials.t1.role': 'Banking & Finance Sector',
            'testimonials.t2.quote': '“From infrastructure design to 24/7 operational resilience, the Kartezya team delivered a scalable cloud architecture that easily handles our peak traffic loads with zero downtime.”',
            'testimonials.t2.author': 'Technology & Infrastructure Lead',
            'testimonials.t2.role': 'E-Commerce & Retail Sector',
            'testimonials.t3.quote': '“Working with Kartezya accelerated our digital transformation roadmap. They understood our business processes deeply and delivered tailored software solutions on time and within budget.”',
            'testimonials.t3.author': 'Digital Transformation Manager',
            'testimonials.t3.role': 'Insurance & Enterprise Sector',
            'common.ctaTitle': 'Kartezya is with you with its fast solutions, reliable partnership and solution-oriented approach.',

            // Footer
            'footer.desc': 'We are a solution-oriented consultancy firm specializing in software development, big data, and content management. We deliver high-quality and sustainable solutions with a customer-focused approach.',
            'footer.quickLinks': 'Quick Links',
            'footer.contact': 'Contact',
            'footer.copyright': '&copy; Copyright 2026 Kartezya. All rights reserved.',
            'footer.terms': 'Terms of Use',
            'footer.privacy': 'Privacy Policy',

            // Index - Hero
            'home.hero.slide1.subtitle': 'Enterprise Software & Architecture',
            'home.hero.slide1.title': 'Scalable Software & Big Data Engineering',
            'home.hero.slide1.desc': 'We engineer high-performance web systems, microservice architectures, and big data platforms trusted by finance, telecom, and e-commerce leaders.',
            'home.hero.slide2.subtitle': 'Digital Transformation & Infrastructure',
            'home.hero.slide2.title': '24/7 Resilient Cloud Infrastructure & Security',
            'home.hero.slide2.desc': 'We modernize core business processes with high-availability cloud architectures, security-first engineering, and end-to-end project delivery.',
            'home.hero.slide3.subtitle': 'AI & SaaS Products',
            'home.hero.slide3.title': 'Next-Generation Products: KSpeaker & Kartezya HR',
            'home.hero.slide3.desc': 'From our AI-powered English speaking partner KSpeaker to our cloud HRMS platform Kartezya HR, we build proprietary products engineered for real-world impact.',
            'home.hero.slide3.ctaPrimary': 'Explore Products',
            'home.hero.slide3.ctaSecondary': 'Request a Demo',

            // Index - Intro
            'home.intro.expLabel': 'Years of experience',
            'home.intro.subtitle': 'Who are we?',
            'home.intro.title': 'Specialized Technology to Provide IT Solutions and Services',
            'home.intro.desc': 'With over 15 years of enterprise engineering experience, we combine agile delivery speed with institutional reliability. We design and deliver mission-critical web systems, software architectures, content management platforms, big data ecosystems, and specialized IT consultancy for leading organizations in banking, telecom, and retail.',
            'home.intro.item1': 'Enterprise-grade delivery & SLA discipline',
            'home.intro.item2': 'Security-by-design & KVKK compliance',
            'home.intro.item3': 'Transparent communication & documentation',
            'home.intro.item4': 'Proven banking & telecom track record',
            'home.intro.item5': 'Long-term strategic technology partnership',
            'home.intro.quote': '"We aim to be a leading software company that provides reliable and high-quality service by effectively using modern information technologies, sees customers and human resources as its most valuable asset, and has a high brand value and is constantly growing."',

            // Index - Leadership, Experts & Company Scale
            'home.team.subtitle': 'LEADERSHIP & SPECIALIST TEAM',
            'home.team.title': 'The People & Experts Behind Your Projects',
            'home.team.m1.label': 'Founded',
            'home.team.m1.sub': 'Over a decade of enterprise trust',
            'home.team.m2.label': 'Company Size',
            'home.team.m2.sub': 'Engineers, architects & consultants',
            'home.team.m3.label': 'Projects Delivered',
            'home.team.m3.sub': 'Banking, telecom & e-commerce',
            'home.team.m4.label': 'Enterprise Clients',
            'home.team.m4.sub': 'Long-term strategic partnerships',
            'home.team.t1.badge': 'Executive Management',
            'home.team.t1.title': 'Founding Leadership & Principal Advisors',
            'home.team.t1.desc': 'Guiding Kartezya since 2009 with hands-on technical leadership. Our management team stays directly involved in key architectural decisions, enterprise governance, and executive stakeholder alignment.',
            'home.team.t1.tag1': 'Executive Governance',
            'home.team.t1.tag2': 'CTO Advisory',
            'home.team.t1.tag3': 'Enterprise Delivery',
            'home.team.t2.badge': 'Core Engineering',
            'home.team.t2.title': 'Software Architects & Senior Developers',
            'home.team.t2.desc': 'Principal architects and full-stack engineers experienced in high-volume banking, insurance, and retail systems. Dedicated squads integrate seamlessly with your internal teams under Agile/Scrum standards.',
            'home.team.t2.tag1': 'Microservices',
            'home.team.t2.tag2': 'Dedicated Squads',
            'home.team.t2.tag3': 'Secure SDLC',
            'home.team.t3.badge': 'Data & AI Practice',
            'home.team.t3.title': 'Big Data & Artificial Intelligence Specialists',
            'home.team.t3.desc': 'Data engineers and AI product specialists building real-time streaming pipelines, large-scale analytical platforms, and proprietary AI solutions such as KSpeaker.',
            'home.team.t3.tag3': 'Applied AI & NLP',
            'home.team.t4.badge': 'PMO & Infrastructure',
            'home.team.t4.title': 'Project Managers, Cloud & SLA Engineers',
            'home.team.t4.desc': 'Certified project leads and cloud infrastructure specialists ensuring on-time delivery, zero-downtime deployments, KVKK compliance, and 24/7 operational continuity.',
            'home.team.t4.tag2': 'Cloud & DevOps',
            'home.team.ctaText': 'Want to meet the senior engineers and consultants who will work on your project?',
            'home.team.ctaBtn': 'Meet Our Specialists',

            // Index & Services - Service Cards
            'home.services.subtitle': 'Our Services',
            'home.services.title': 'We Offer a Wide Range of IT Services',
            'services.consulting.title': 'Consulting Services',
            'services.consulting.excerpt': 'We provide expert consulting in software architecture, dedicated development teams, and big data ecosystems (Hadoop, Spark, Kafka) to build efficient, scalable, and secure enterprise systems.',
            'services.project.title': 'Project Management',
            'services.project.excerpt': 'Comprehensive, end-to-end IT project management delivered on-site or remotely using Agile, Waterfall, or hybrid methodologies—ensuring on-time, on-budget, and transparent delivery.',
            'services.infrastructure.title': 'Infrastructure Services',
            'services.infrastructure.excerpt': 'Robust, high-availability cloud, data center, networking, and disaster recovery infrastructures engineered to keep high-traffic and mission-critical operations running 24/7.',
            'services.digital.title': 'Digital Transformation',
            'services.digital.excerpt': 'Strategic technology roadmaps, business process automation, cloud integration, and advanced analytics designed to modernize operations and create lasting competitive advantage.',

            // Index - Best Tech
            'home.tech.subtitle': 'technology index',
            'home.tech.title': 'We Are Always The Best For Technology Solution',
            'home.tech.desc': 'With our high customer satisfaction rate, we offer a wide range of customized solutions from IT management to digital transformation. With our experienced team and state-of-the-art infrastructure, we complete your projects on time and within your budget.',
            'home.tech.expTitle': 'Experience',
            'home.tech.expDesc': 'We make your projects successful with our expert team.',
            'home.tech.supportTitle': 'Quick Support',
            'home.tech.supportDesc': 'We find instant solutions to your problems.',
            'home.tech.skill1': 'IT Management & SLA Operations',
            'home.tech.skill1.desc': 'Proactive monitoring, incident response, and 24/7 operational continuity.',
            'home.tech.skill1.tag': '24/7 SLA',
            'home.tech.skill2': 'Data Security & Compliance',
            'home.tech.skill2.desc': 'KVKK-aligned security architectures, access controls, and resilient backups.',
            'home.tech.skill2.tag': 'KVKK / ISO',
            'home.tech.skill3': 'Scalable Technology Solutions',
            'home.tech.skill3.desc': 'Cloud-native architectures, microservices, and high-volume big data systems.',
            'home.tech.skill3.tag': 'Cloud & Data',

            // Index - Process
            'home.process.subtitle': 'Working Process',
            'home.process.title': 'Get your IT solutions in 3 easy steps',
            'home.process.step1.title': 'Understanding Your Story',
            'home.process.step1.desc': 'We understand your needs by listening to your brand’s story and goals. We plan a successful business partnership with accurate analysis.',
            'home.process.step2.title': 'Customize Software Solutions',
            'home.process.step2.desc': 'We determine your software needs and offer you customized solutions. We provide rapid developments in areas such as e-commerce and digital marketing.',
            'home.process.step3.title': 'Provide Ongoing Support',
            'home.process.step3.desc': 'Our expert team helps you increase your customer interaction and maximize your sales with technical and marketing support.',

            // Index - FAQ
            'home.faq.subtitle': 'FREQUENTLY ASKED QUESTIONS',
            'home.faq.title': 'Do you have a question you would like to ask our team?',
            'home.faq.q1': 'What exactly is software consulting?',
            'home.faq.a1': 'Software consultancy is a service that develops software solutions specific to your business’s needs, optimizes your existing systems, and creates digital transformation strategies. Our expert team guides you at every stage of your projects and offers the best technological solutions.',
            'home.faq.q2': 'To which sectors do you provide software consultancy services?',
            'home.faq.a2': 'We provide software consultancy services to various sectors such as finance, healthcare, retail, education, logistics, e-commerce. We provide the customized solutions you need with the technology and methods appropriate for your sector.',
            'home.faq.q3': 'What kind of process do you follow in software projects?',
            'home.faq.a3': 'In our projects, we first analyze your needs, then make a detailed plan. This process covers the design, development, testing and delivery stages. We also ensure that your project always runs smoothly with our post-delivery support and maintenance services.',
            'home.faq.q4': 'How much do your software consulting services cost?',
            'home.faq.a4': 'Costs may vary depending on the scope, technical requirements and duration of your project. In order to provide you with the most suitable solution, we hold a free initial meeting and prepare a special offer for your project.',
            'home.faq.ctaText': 'Ready to discuss your project? Schedule a free initial consultation and receive a tailored proposal.',

            // Index - Portfolio & Ticker
            'home.works.subtitle': 'OUR PRODUCTS & PROJECTS',
            'home.works.title': 'Featured Products Built by Kartezya',
            'home.works.p1.cat': 'Mobile App • Artificial Intelligence',
            'home.works.p1.name': 'KSpeaker',
            'home.works.p1.tagline': 'AI English Speaking Partner',
            'home.works.p1.desc': 'Practice fluent English anytime with a real-time AI voice partner that listens, responds naturally, and coaches your pronunciation.',
            'home.works.p1.t1': 'iOS App Store',
            'home.works.p1.t2': 'Real-Time Voice AI',
            'home.works.p1.t3': 'Instant Feedback',
            'home.works.p2.cat': 'Cloud SaaS • Enterprise HRMS',
            'home.works.p2.name': 'Kartezya HR',
            'home.works.p2.tagline': 'HR Management System',
            'home.works.p2.desc': 'Unify employee directories, department hierarchies, leave approvals, expense claims, and corporate events in a single cloud dashboard.',
            'home.works.p2.t1': 'Cloud SaaS',
            'home.works.p2.t2': 'Leave & Expense Flows',
            'home.works.p2.t3': 'TR / EN Ready',
            'home.works.cta': 'Explore Product Details',
            'home.ticker.title': 'JOIN 15+ COMPANIES THAT TRUST KARTEZYA',

            // About Page
            'about.intro.subtitle': 'Who are we',
            'about.intro.title': 'Exclusive Technology to Provide IT Solutions & Services',
            'about.intro.desc': 'With over 15 years of enterprise engineering experience, we combine agile execution with the governance, security, and continuity standards demanded by banks and large enterprises. We deliver high-impact projects in web systems, software architecture, content management, big data, and specialized software consultancy.',
            'about.intro.quote': '"We aim to be a leading software company that provides reliable and high-quality service by using modern information technologies effectively, sees customers and human resources as its most valuable asset, and grows continuously with high brand value."',
            'about.stats.subtitle': "Let's Start Building Your Dream Together",
            'about.stats.title': 'What We Bring',
            'about.stats.s1': 'Happy Clients',
            'about.stats.s2': 'Ready Projects',
            'about.stats.s3': 'Active Clients',
            'about.stats.s4': 'Projects Done',
            'about.values.subtitle': 'technology index',
            'about.values.title': 'We Are Always The Best For Technology Solution',
            'about.values.desc': 'We are a low-cost and result-oriented software company that understands customer needs and offers the most appropriate solutions and value propositions, works with modern technologies, and prioritizes customer satisfaction. We are a team with high technical capacity, constantly developing and solution-oriented.',
            'about.process.p1.title': 'Customer Communication',
            'about.process.p1.desc': 'Proactive and transparent updates regarding objectives, timelines, and budgets throughout the lifecycle.',
            'about.process.p2.title': 'IT Professional Services & Scheduling',
            'about.process.p2.desc': 'Resource planning, mapping milestone allocations, and establishing realistic deliverables.',
            'about.process.p3.title': 'Development Process',
            'about.process.p3.desc': 'Employing modern tools and clean software architectures with Agile/Scrum standards.',
            'about.process.p4.title': 'Testing, Delivery & Support',
            'about.process.p4.desc': 'Rigorous quality controls, zero-downtime integration, and robust SLA tech support.',
            'about.skills.title': 'Core Competencies & Tech Stack',
            'about.skills.s1': 'IT Management',
            'about.skills.s1.tag': 'SLA & Ops',
            'about.skills.s2': 'Architectural Consultancy',
            'about.skills.s2.tag': 'Microservices',
            'about.skills.s3': 'Mobile Apps',
            'about.skills.s3.tag': 'iOS & Android',
            'about.skills.s4': 'UX/UI Design',
            'about.skills.s4.tag': 'Product Design',
            'about.skills.s5': 'Big Data (Hadoop, Cassandra, Spark)',
            'about.skills.s5.tag': 'Data Eng.',
            'about.skills.s6': 'Web Technologies',
            'about.skills.s6.tag': 'Full-Stack',
            'about.skills.s7': 'Project Management',
            'about.skills.s7.tag': 'Agile / Scrum',
            'about.skills.s8': 'Digital Transformation',
            'about.skills.s8.tag': 'Enterprise',

            // Services Overview Page
            'servicesPage.sub1': 'Modernization',
            'servicesPage.sub2': 'IT Infrastructure',
            'servicesPage.sub3': 'IT Management',
            'servicesPage.sub4': 'IT Consulting',

            // Contact Page
            'contact.subtitle': 'OUR CONTACTS',
            'contact.title': 'Get Our Contacts From Here',
            'contact.desc': 'You can contact us using the channels below.',
            'contact.location': 'Location',
            'contact.support': 'Support',
            'contact.emailUs': 'Email us',
            'contact.form.title': 'Leave your message',
            'contact.form.badge': 'Free Initial Consultation & Project Analysis',
            'contact.form.desc': 'Your e-mail address will not be published anywhere and will not be shared with third parties. Required fields are marked *',
            'contact.form.firstName': 'First Name *',
            'contact.form.firstNamePh': 'First Name*',
            'contact.form.lastName': 'Last Name *',
            'contact.form.lastNamePh': 'Last Name*',
            'contact.form.phone': 'Phone Number *',
            'contact.form.phonePh': 'Phone Number*',
            'contact.form.email': 'Your Email *',
            'contact.form.emailPh': 'Your email*',
            'contact.form.message': 'Your Message *',
            'contact.form.messagePh': 'Your messages...',
            'contact.form.submit': 'Submit',
            'contact.form.sending': 'Sending...',
            'contact.form.errorRequired': 'Please fill in all required fields.',
            'contact.form.errorServer': 'Could not send your message right now. Please try again or email info@kartezya.com.',
            'contact.form.errorRateLimit': 'Too many requests. Please wait a few minutes and try again.',
            'contact.form.success': 'Your message has been sent successfully! We will get in touch with you shortly.',

            // Service Consulting Page
            'sc.h2': 'Consulting Services for Your Success',
            'sc.p1': 'At Kartezya Technology, we offer expert consulting services across a variety of domains, including architecture, software development, and big data. Our goal is to help you build efficient, scalable, and secure systems that meet your unique business needs. Whether you’re looking to optimize your software design, need additional developer resources, or require guidance on handling large-scale data, our experienced team is here to assist you every step of the way.',
            'sc.p2': 'Below is a brief overview of our consulting services:',
            'sc.s1.h3': '1. Architecture Consulting',
            'sc.s1.p': 'Architecture consulting plays a critical role in ensuring the success of your software projects. Our comprehensive service includes:',
            'sc.s1.li1': '<strong>Software Design & Development:</strong> We handle the design of your software, ensuring the system’s modules are accurately developed.',
            'sc.s1.li2': '<strong>Industry Standards Compliance:</strong> We ensure that all systems we design adhere to industry standards and best practices.',
            'sc.s1.li3': '<strong>System Performance, Security, and Scalability:</strong> Our consulting also focuses on optimizing the performance, security, and scalability of your systems, ensuring long-term success.',
            'sc.s1.li4': '<strong>Sustainability:</strong> We work with you to build systems that are not only efficient but sustainable for future growth.',
            'sc.s1.li5': '<strong>Collaboration on Technology Selection & Infrastructure Design:</strong> From selecting the right technology stack to designing the underlying infrastructure, we collaborate closely with you to ensure the architecture aligns with your project’s goals and requirements.',
            'sc.s2.h3': '2. Software Development Consulting',
            'sc.s2.p': 'During the software development process, you may encounter situations where additional developers or specialized skills are needed. In such cases, we offer outsourcing services to help accelerate your project:',
            'sc.s2.li1': '<strong>Outsourcing Expertise:</strong> We provide skilled developers to meet your specific project needs, helping to speed up development.',
            'sc.s2.li2': '<strong>Expert Team Support:</strong> Our expert team steps in to handle the software development processes you require, ensuring smooth project progression.',
            'sc.s2.li3': '<strong>Modern Methodologies:</strong> We leverage Agile and Scrum methodologies to enhance efficiency and ensure your project progresses smoothly and on time.',
            'sc.s2.li4': '<strong>Reduced Project Timelines:</strong> By using outsourcing, we help you optimize budgets and minimize the time it takes to complete your project.',
            'sc.s3.h3': '3. Big Data Consulting',
            'sc.s3.p': 'Big Data management requires specialized knowledge and expertise to handle growing volumes and complex data effectively:',
            'sc.s3.li1': '<strong>Data Collection, Storage, and Processing:</strong> We guide you through the entire Big Data process, from data collection to storage, processing, and analysis.',
            'sc.s3.li2': '<strong>Technology Recommendations:</strong> We help you identify the most suitable technologies for your needs, providing in-depth insights into how to implement them.',
            'sc.s3.li3': '<strong>Infrastructure Assessment:</strong> We evaluate your existing infrastructure and provide architectural design support to ensure efficient data management.',
            'sc.s3.li4': '<strong>Ecosystem Tools Integration:</strong> Our team helps you select and implement the best tools in the Big Data ecosystem, including Apache Hadoop, Apache Spark, and Apache Kafka.',
            'sc.s3.li5': '<strong>Tailored Solutions & Implementation Oversight:</strong> We create custom Big Data solutions that align with your project’s goals and oversee execution from concept to completion.',
            'sc.cta.h3': 'Contact Us for More Information',
            'sc.cta.p': 'If you would like more detailed information about our consulting services or need assistance in creating a tailored solution for your project, contact us today. Our team is happy to analyze your needs and provide the best recommendations to ensure your project’s success.',

            // Service Digital Page
            'sd.h2': 'Redefine the Future of Your Business',
            'sd.p1': 'Digital transformation is more than just adopting new technologies; it’s about optimizing your business processes, enhancing customer satisfaction, and creating an innovative culture that propels your business forward. At Kartezya Technology, we provide expert solutions to help you harness the power of digitalization and fully leverage the opportunities it brings.',
            'sd.p2': 'By redesigning your technological infrastructure, we streamline your operations, increase employee productivity, and accelerate your journey toward achieving your business goals. Regardless of your industry, our tailored strategies ensure that you can experience the full benefits of digital transformation.',
            'sd.h3.1': 'Our Digital Transformation Services Include:',
            'sd.s1.h4': '1. Strategic Technology Planning',
            'sd.s1.p': 'We work with you to develop a comprehensive digital transformation roadmap that aligns with your long-term business objectives. Our roadmap ensures that the technological changes you make contribute to sustainable growth and are in line with your overarching business goals.',
            'sd.s2.h4': '2. Business Process Automation',
            'sd.s2.p': 'Streamline and accelerate manual, time-consuming processes using efficient digital solutions. Cut operational costs and increase efficiency by automating repetitive tasks, allowing your team to focus on more strategic initiatives.',
            'sd.s3.h4': '3. Customer Experience Solutions',
            'sd.s3.p': 'Enhance customer satisfaction through digital tools and platforms designed to deliver seamless, personalized experiences. Build customer loyalty by providing consistent, high-quality interactions, fostering trust and long-term relationships.',
            'sd.s4.h4': '4. Cloud Technology Integration',
            'sd.s4.p': 'Integrate scalable cloud solutions that reduce operational workload and provide the flexibility your business needs to grow. Ensure your infrastructure remains agile and able to adapt to evolving business demands.',
            'sd.s5.h4': '5. Cybersecurity and Compliance',
            'sd.s5.p': 'Protect your business from digital risks with robust cybersecurity practices. Ensure compliance with industry regulations, safeguarding both your company and customers from potential vulnerabilities and risks.',
            'sd.s6.h4': '6. Data Management and Analytics',
            'sd.s6.p': 'Transform valuable data into actionable insights through advanced analytics tools. Use this information to make smarter decisions and support strategic business growth.',
            'sd.why.h3': 'Why Digital Transformation?',
            'sd.why.p': 'In today’s rapidly evolving business landscape, digital transformation is essential for maintaining a competitive edge. It enables businesses to stay adaptable, deliver exceptional service, and drive innovation.',
            'sd.why.li1': '<strong>Efficiency and Operational Excellence:</strong> Adopting digital tools allows you to streamline processes, making your operations faster, more agile, and more efficient.',
            'sd.why.li2': '<strong>Cost Control:</strong> Investing in technology leads to long-term cost savings by automating tasks and optimizing resource usage.',
            'sd.why.li3': '<strong>Competitive Advantage:</strong> Stay ahead of competitors by leveraging the latest technologies to innovate and improve your offerings.',
            'sd.why.li4': '<strong>Customer Loyalty:</strong> Deliver personalized, seamless experiences that resonate with customers, building trust and long-term loyalty.',
            'sd.partner.h3': 'Your Strategic Partner in Digital Transformation',
            'sd.partner.p': 'At Kartezya Technology, we are committed to being your trusted partner in navigating the digital transformation journey. With tailored solutions designed to meet your unique business needs, we equip you to thrive in today’s fast-paced, ever-evolving digital landscape.',

            // Service Infrastructure Page
            'si.h2': 'Reliable and Scalable Infrastructure Solutions',
            'si.p1': 'At Kartezya Technology, we understand that a solid infrastructure is the foundation of any successful project. Our team provides robust, secure, and scalable infrastructure solutions that ensure your project operates seamlessly 24/7, with optimal performance, security, and reliability. Whether you’re handling high traffic, large data volumes, or complex operations, we have the expertise to design an infrastructure that perfectly aligns with your unique needs.',
            'si.why.h3': 'Why is Infrastructure So Important?',
            'si.why.p': 'For a project to run smoothly, maintain optimal performance, and ensure security and reliability, it is essential to have a robust and well-designed infrastructure:',
            'si.why.li1': '<strong>Backbone of Any Project:</strong> The infrastructure acts as the backbone of your project, ensuring smooth operations and continuous service delivery.',
            'si.why.li2': '<strong>Impacts Success and Longevity:</strong> The quality of your infrastructure significantly impacts the success and sustainability of your project, influencing both its efficiency and growth over time.',
            'si.why.li3': '<strong>Supports Daily Operations:</strong> A strong infrastructure supports day-to-day activities while ensuring scalability, flexibility, and resilience in response to challenges or growth.',
            'si.app.h3': 'Our Approach to Infrastructure Solutions',
            'si.app.p': 'Recognizing the critical importance of infrastructure, we design and develop fast, secure, and reliable solutions tailored to meet the unique needs of your projects. Here’s how we ensure your infrastructure delivers optimal results:',
            'si.app.li1': '<strong>1. High Availability & Minimal Downtime:</strong> We prioritize high availability, ensuring your systems remain operational at all times, with minimal downtime for both planned and unplanned events.',
            'si.app.li2': '<strong>2. Performance Optimization:</strong> Our infrastructure solutions are designed to handle high traffic, large data volumes, and complex operations without compromising performance. We use the latest technologies to ensure scalability and speed.',
            'si.app.li3': '<strong>3. Maximum Security:</strong> Security is a top priority; we implement cutting-edge security protocols to ensure your infrastructure is protected against threats and vulnerabilities.',
            'si.app.li4': '<strong>4. Scalability for Future Growth:</strong> We design infrastructure with the future in mind, ensuring it can scale efficiently as your needs grow, from cloud services to physical data centers.',
            'si.e2e.h3': 'End-to-End Infrastructure Services',
            'si.e2e.p': 'We offer a full spectrum of infrastructure services to meet all your needs:',
            'si.e2e.li1': '<strong>Cloud Services:</strong> Flexible, scalable, and cost-effective cloud infrastructure solutions that support your growth.',
            'si.e2e.li2': '<strong>Data Centers:</strong> Reliable and secure data center infrastructure that supports large-scale data management.',
            'si.e2e.li3': '<strong>Networking Solutions:</strong> Secure, high-speed networks designed for performance, reliability, and security.',
            'si.e2e.li4': '<strong>Disaster Recovery Plans:</strong> Comprehensive disaster recovery solutions to ensure business continuity and minimize the impact of potential disruptions.',
            'si.custom.h3': 'Customized Solutions for Your Project',
            'si.custom.p': 'We take a consultative approach to design infrastructure solutions tailored to your specific needs. We begin by thoroughly assessing your project requirements to ensure we understand your operational needs, traffic volumes, and growth trajectory. Based on this, we design customized, future-proof designs ready for future expansions.',
            'si.cta.h3': 'Contact Us for More Information',
            'si.cta.p': 'If you would like more detailed information about our Infrastructure services or if you need assistance in designing a solution tailored to your project, please don’t hesitate to contact us. Our team is here to provide you with the expertise and support you need to ensure the success and longevity of your project.',

            // Service Project Page
            'sp.h2': 'End-to-End Project Management Solutions at Kartezya Technology',
            'sp.p1': 'At Kartezya Technology, we specialize in providing comprehensive, end-to-end project management solutions that ensure the successful outcome of your projects. Whether working on-site at your location or remotely, our experienced and dedicated team guarantees that your project is delivered on time, within budget, and meets all defined objectives.',
            'sp.p2': 'We focus on clear communication, collaboration, and quality control, helping you navigate each stage of the project with confidence. Below are the key components of our project management services.',
            'sp.h3.1': 'Our Project Management Services Include:',
            'sp.s1.h4': '1. Project Planning and Execution',
            'sp.s1.p': 'We provide full support in the creation and implementation of project plans, both on-site at your location and remotely. We help you define the scope, timeline, and resource allocation required to ensure smooth project execution, collaborating closely with your team.',
            'sp.s2.h4': '2. Comprehensive Documentation',
            'sp.s2.p': 'Thorough documentation is a key pillar throughout the project lifecycle. This includes project charters to outline objectives, detailed timelines showing milestones, resource management plans, risk logs to mitigate potential issues, and routine progress reports for stakeholder transparency.',
            'sp.s3.h4': '3. Ongoing Monitoring and Quality Control',
            'sp.s3.p': 'We continuously monitor project progress to ensure it remains on track. We implement quality control processes, identifying and addressing any issues proactively to avoid delays, supported by regular status updates and project reviews.',
            'sp.s4.h4': '4. Flexible Project Management Methodologies',
            'sp.s4.p': 'We offer flexibility in adopting various management approaches tailored to your project needs: Agile/Scrum for iterative developments, Waterfall for structured and sequential plans, or Hybrid methodologies combining the strengths of both.',
            'sp.s5.h4': '5. Risk Management and Problem Solving',
            'sp.s5.p': 'We identify and assess potential risks early in the process to prevent setbacks, implementing risk mitigation strategies and proactive problem-solving to overcome unexpected challenges.',
            'sp.s6.h4': '6. Team Coordination and Communication',
            'sp.s6.p': 'We establish constant communication channels with all teams involved to ensure alignment with objectives, coordinate timeline dependencies, and facilitate status meetings to resolve conflicts promptly.',
            'sp.why.h3': 'Why Choose Kartezya Technology for Project Management?',
            'sp.why.li1': '<strong>Timely and On-Budget Delivery:</strong> Our primary focus is on delivering high-quality projects on time and within the specified budget.',
            'sp.why.li2': '<strong>Experienced Team:</strong> We bring a wealth of experience in handling projects of varying size and complexity, offering insights that drive project success.',
            'sp.why.li3': '<strong>Proven Methodologies:</strong> Tailored approaches (Agile, Waterfall, Hybrid) designed to best fit your project context.',
            'sp.why.li4': '<strong>Quality Assurance:</strong> Rigorous quality control measures implemented throughout the project lifecycle.',
            'sp.why.li5': '<strong>Transparency and Collaboration:</strong> Clear communication and comprehensive documentation that keeps all stakeholders informed.',
            'sp.cta.h3': 'Contact Us for More Information',
            'sp.cta.p': 'If you would like more detailed information about our Project Management services or need assistance with a specific project, please don’t hesitate to contact us. Our team is ready to analyze your needs and provide a tailored solution to ensure the success of your project.',

            // Project HR Page
            'phr.heroTitle': 'Kartezya HR Management System',
            'phr.breadcrumb': 'Kartezya HR',
            'phr.h2': 'Modern Human Resources Management',
            'phr.p1': 'Welcome to the <strong>Kartezya HR Management System</strong>. This platform is a next-generation, cloud-based Human Resources Management Software (HRMS) designed to help businesses optimize, automate, and organize their core human resources operations. By integrating employee tracking, department planning, leave flows, expense tracking, and event management into a unified SaaS dashboard, Kartezya HR streamlines workflows, minimizes paperwork, and enhances employee engagement.',
            'phr.p2': 'By moving your human resource processes to Kartezya HR, you can simplify communication between management and teams, decrease processing times for claims and time-offs, and maintain secure digital records of your entire organizational structure.',
            'phr.h3.modules': 'System Modules & Capabilities',
            'phr.m1.h4': '👥 Employee Directory & Profile Management',
            'phr.m1.p': 'Easily add, edit, and archive employee records. Track personal information, employment files, contract details, performance metrics, job descriptions, and team assignments within a secure database compliant with data protection standards.',
            'phr.m2.h4': '🏢 Department & Position Organization',
            'phr.m2.p': 'Define hierarchical organizational structures, establish divisions, and assign team leads. Visualize reporting relationships and track employee capacity across departments dynamically.',
            'phr.m3.h4': '📅 Leave & Vacation Management Flow',
            'phr.m3.p': 'Simplify leave request submissions, manager approval workflows, and vacation calendars. Kartezya HR automatically updates individual time-off balances, maintains leave history, and generates detailed reports for payroll alignment.',
            'phr.m4.h4': '💰 Expense & Claim Tracking',
            'phr.m4.p': 'Accelerate the process of evaluating employee expense claims. Employees can upload invoices and submit expense requests, allowing managers to approve, reject, and track payment transactions directly through the dashboard.',
            'phr.m5.h4': '🎉 Corporate Event Planning & Announcements',
            'phr.m5.p': 'Schedule company-wide meetings, professional webinars, workshops, or team-building events. Publish internal announcements, manage RSVP lists, and coordinate employee participation seamlessly.',
            'phr.demo.h3': 'Request a Demo',
            'phr.demo.p': 'Interested in implementing the Kartezya HR Management System for your organization? Contact us today to schedule a live demo. Our consultants will evaluate your requirements and customize KHR to fit your organizational size and goals.',
            'phr.sidebar.kspeaker': 'KSpeaker App',
            'phr.sidebar.otherProjects': 'All Products',
            'phr.info.title': 'System Info',
            'phr.info.platformLabel': 'Platform:',
            'phr.info.platformVal': 'Cloud SaaS / Web',
            'phr.info.dbLabel': 'Database:',
            'phr.info.dbVal': 'Secure SQL',
            'phr.info.targetLabel': 'Target:',
            'phr.info.targetVal': 'SMEs & Enterprises',
            'phr.info.langLabel': 'Language:',
            'phr.info.langVal': 'TR, EN Support',

            // Project KSpeaker Page
            'pks.heroTitle': 'KSpeaker - AI Speaking Partner',
            'pks.breadcrumb': 'KSpeaker App',
            'pks.h2': 'Master English with KSpeaker',
            'pks.p1': '<strong>KSpeaker</strong> is an innovative, AI-powered English language learning application designed to serve as your personal conversation partner. Developed by Recep Yılmaz and backed by Kartezya Technology, KSpeaker utilizes advanced natural language processing and real-time speech recognition to help language learners speak English with confidence and clarity.',
            'pks.p2': 'Rather than traditional memorization, KSpeaker offers a natural, interactive learning cycle. By chatting on a variety of topics, speaking in real-time, and receiving instant grammar and pronunciation feedback, users can naturally transition from hesitant speakers to fluent conversationalists.',
            'pks.h3.features': 'Key App Features',
            'pks.f1.h4': '1. Real-Time AI Conversations',
            'pks.f1.p': 'Engage in natural, open-ended voice chats with an AI that listens, understands, and speaks back. It simulates real-life social and professional scenarios to help you lose your speaking anxiety.',
            'pks.f2.h4': '2. Instant Feedback & Analysis',
            'pks.f2.p': 'Get instant spelling, pronunciation, and grammatical suggestions right after your dialogue turns. KSpeaker detects errors and provides tips on how to improve your sentence structure and accent.',
            'pks.f3.h4': '3. Custom Animated AI Characters',
            'pks.f3.p': 'Practice with animated voice guides that feature diverse background accents and conversational paces. You can customize themes and select light or dark styles to make your learning environment comfortable.',
            'pks.f4.h4': '4. Unlimited & Interactive Topics',
            'pks.f4.p': 'Whether you are preparing for a job interview, studying for IELTS/TOEFL, practicing daily business communication, or simply getting ready for travels, KSpeaker has modules tailored to every interest.',
            'pks.f5.h4': '5. Fluent Progress Tracking',
            'pks.f5.p': 'Track your fluency growth, speaking frequency, confidence index, and active vocabulary count inside a beautifully designed dashboard that encourages daily practice habits.',
            'pks.dl.h3': 'Download KSpeaker on iOS',
            'pks.dl.p': 'Practice English speaking with your personal AI partner today. Available for iPhone devices.',
            'pks.dl.btn': 'Download on the App Store',
            'pks.sidebar.dlTitle': 'Download App',
            'pks.sidebar.dlDesc': 'Download KSpeaker on your iPhone to start practicing English with AI voice guidance.',
            'pks.sidebar.dlBtn': 'Get on App Store',

            // Careers Page
            'careers.heroTitle': 'Open Positions',
            'careers.breadcrumb': 'Open Positions',
            'careers.subtitle': 'CAREERS AT KARTEZYA',
            'careers.title': 'Build the Future of Technology With Us',
            'careers.desc': 'We are an experienced, agile, and engineering-driven team building mission-critical web systems, enterprise architectures, big data platforms, and AI-powered products.',
            'careers.empty.badge': 'No Active Openings',
            'careers.empty.title': 'There are currently no open positions',
            'careers.empty.desc': 'We do not have any active job listings at the moment, but we are always excited to meet talented engineers, designers, and technology enthusiasts. Send us a general application and we will reach out as soon as a suitable role opens up.',
            'careers.empty.applyBtn': 'Submit General Application',
            'careers.empty.cvBtn': 'Send CV: info@kartezya.com',
            'careers.perks.subtitle': 'WHY KARTEZYA',
            'careers.perks.title': 'Life & Culture at Kartezya',
            'careers.perks.p1.title': 'Agile Engineering Discipline',
            'careers.perks.p1.desc': 'Fast decision-making, transparent engineering standards, and collaborative teams where every idea is valued.',
            'careers.perks.p2.title': 'Modern Tech Stack',
            'careers.perks.p2.desc': 'Hands-on experience with cloud architectures, big data ecosystems, AI integrations, and scalable web platforms.',
            'careers.perks.p3.title': 'Continuous Growth',
            'careers.perks.p3.desc': 'A research-oriented environment that encourages learning, knowledge sharing, and personal development.',

            // Privacy Policy & KVKK Page
            'privacy.heroTitle': 'Privacy Policy & KVKK Notice',
            'privacy.breadcrumb': 'Privacy Policy',
            'privacy.updated': 'Last Updated: 2026',
            'privacy.h2': 'Personal Data Protection & Privacy Policy',
            'privacy.intro': 'At Kartezya Technology ("Kartezya"), we attach great importance to the privacy and security of the personal data of our website visitors, customers, and business partners. This Privacy Policy and Clarification Text has been prepared in accordance with Law No. 6698 on the Protection of Personal Data ("KVKK") and applicable legislation.',
            'privacy.s1.h3': '1. Data Controller',
            'privacy.s1.p': 'Pursuant to KVKK, your personal data is processed by Kartezya Technology as the Data Controller. Address: Buyaka, Fatih Sultan Mehmet, İstanbul 34771. E-mail: info@kartezya.com.',
            'privacy.s2.h3': '2. Personal Data Collected and Method of Collection',
            'privacy.s2.p': 'When you visit our website or contact us through our contact form, we may collect the following personal data electronically:',
            'privacy.s2.li1': '<strong>Identity & Contact Information:</strong> First name, last name, e-mail address, and phone number submitted voluntarily via the contact form.',
            'privacy.s2.li2': '<strong>Message & Request Content:</strong> Information you share in your inquiry, project request, or general career application.',
            'privacy.s2.li3': '<strong>Technical & Preference Data:</strong> Language preference stored locally in your browser (localStorage) and standard server access logs for security.',
            'privacy.s3.h3': '3. Purposes and Legal Grounds of Processing',
            'privacy.s3.p': 'Your personal data is processed based on the legal grounds specified in Article 5 of KVKK (legitimate interest, establishment or performance of a contract, fulfillment of legal obligations, or explicit consent where required) for the following purposes:',
            'privacy.s3.li1': 'Responding to your inquiries, service requests, and demo applications.',
            'privacy.s3.li2': 'Managing communication processes with clients, prospective clients, and job applicants.',
            'privacy.s3.li3': 'Ensuring information security and improving website functionality and user experience.',
            'privacy.s3.li4': 'Fulfilling obligations arising from applicable laws and regulations.',
            'privacy.s4.h3': '4. Data Sharing and Transfers',
            'privacy.s4.p': 'Your personal data is never sold or shared with third parties for unauthorized marketing purposes. Data may only be shared with authorized public institutions when legally required, or with our technical infrastructure providers solely to the extent necessary to deliver communication services securely.',
            'privacy.s5.h3': '5. Data Security and Retention Period',
            'privacy.s5.p': 'Kartezya takes all necessary technical and administrative measures to prevent unlawful processing of or unauthorized access to personal data. Personal data is retained only for the period required by the purpose of processing or statutory retention periods, after which it is deleted, destroyed, or anonymized.',
            'privacy.s6.h3': '6. Your Rights Under Article 11 of KVKK',
            'privacy.s6.p': 'As a data subject, you have the right to apply to Kartezya at any time to:',
            'privacy.s6.li1': 'Learn whether your personal data is being processed and request information if it has been processed,',
            'privacy.s6.li2': 'Learn the purpose of processing and whether data is used in accordance with that purpose,',
            'privacy.s6.li3': 'Request correction of incomplete or inaccurate data, or deletion/destruction under KVKK conditions,',
            'privacy.s6.li4': 'Object to unfavorable results arising from automated analysis and claim compensation in case of unlawful damage.',
            'privacy.s7.h3': '7. Contact for Data Requests',
            'privacy.s7.p': 'You may submit your requests regarding your rights under KVKK by sending an e-mail to info@kartezya.com or in writing to our Istanbul office address. Requests are concluded as soon as possible and within 30 days at the latest.',

            // Terms of Use Page
            'terms.heroTitle': 'Terms of Use',
            'terms.breadcrumb': 'Terms of Use',
            'terms.updated': 'Last Updated: 2026',
            'terms.h2': 'Website Terms of Use',
            'terms.intro': 'Welcome to the website of Kartezya Technology ("Kartezya"). By accessing or using this website, you agree to be bound by the following Terms of Use. If you do not agree with these terms, please refrain from using the website.',
            'terms.s1.h3': '1. Scope of Information',
            'terms.s1.p': 'All content on this website — including descriptions of our consulting, software development, infrastructure, project management, and digital transformation services — is provided for general informational purposes only and does not constitute a binding commercial offer unless formalized in a written agreement.',
            'terms.s2.h3': '2. Intellectual Property Rights',
            'terms.s2.p': 'All trademarks, logos, designs, texts, graphics, software interfaces, and visual assets featured on this website belong to Kartezya Technology or are used with permission. Unauthorized copying, reproduction, distribution, or commercial use of any content without prior written consent is prohibited.',
            'terms.s3.h3': '3. Acceptable Use',
            'terms.s3.p': 'Users agree to use this website only for lawful purposes and not to engage in any activity that could damage, overload, impair, or compromise the security and availability of the site or its underlying infrastructure.',
            'terms.s4.h3': '4. Third-Party Links',
            'terms.s4.p': 'This website may contain links to third-party websites or platforms (such as LinkedIn, Google Maps, or the App Store). Kartezya has no control over the content or privacy practices of external sites and assumes no responsibility for them.',
            'terms.s5.h3': '5. Limitation of Liability',
            'terms.s5.p': 'While Kartezya strives to keep website information accurate and up to date, we make no warranties regarding completeness or uninterrupted availability. Kartezya shall not be liable for any direct or indirect damages arising from the use of or inability to use this website.',
            'terms.s6.h3': '6. Privacy & Personal Data',
            'terms.s6.p': 'The collection and processing of personal data through this website are governed by our Privacy Policy & KVKK Notice. Please review it to understand how we protect your information.',
            'terms.s7.h3': '7. Amendments and Governing Law',
            'terms.s7.p': 'Kartezya reserves the right to update these Terms of Use at any time without prior notice. These terms are governed by the laws of the Republic of Turkey, and Istanbul courts and enforcement offices shall have jurisdiction over any disputes.',

            // Enterprise Security, Compliance & SLA Governance
            'governance.subtitle': 'ENTERPRISE GOVERNANCE & TRUST',
            'governance.title': 'Security, Compliance & SLA Standards Built for Regulated Industries',
            'governance.desc': 'Designed to meet the architectural, information security, and operational continuity expectations of banking, finance, telecom, and enterprise technology leaders.',
            'governance.g1.title': 'Security-by-Design Architecture',
            'governance.g1.desc': 'Secure SDLC processes aligned with ISO 27001 information security principles, strict access controls, code reviews, and end-to-end data encryption.',
            'governance.g1.pill': 'ISO 27001 Aligned',
            'governance.g2.title': 'KVKK & Regulatory Compliance',
            'governance.g2.desc': 'Full compliance with Law No. 6698 (KVKK) and sector-specific data privacy requirements through auditable data governance and retention policies.',
            'governance.g2.pill': 'KVKK Compliant',
            'governance.g3.title': 'SLA-Backed Support & Continuity',
            'governance.g3.desc': 'Defined response and resolution SLAs, 24/7 proactive system monitoring, zero-downtime deployment workflows, and tested disaster recovery plans.',
            'governance.g3.pill': '24/7 SLA Model',
            'governance.g4.title': 'Auditable Enterprise Delivery',
            'governance.g4.desc': '15+ years of proven delivery across banking and telecom with comprehensive documentation, risk logs, and transparent milestone governance.',
            'governance.g4.pill': '15+ Years Maturity'
        },

        tr: {
            // Meta
            'meta.index.title': 'Kartezya - Teknoloji Ürünleri ve Çözümleri',
            'meta.index.description': 'Kartezya; çevik yazılım çözümleri, büyük veri danışmanlığı, yazılım mimarisi tasarımı ve içerik yönetim sistemleri sunar.',
            'meta.about.title': 'Hakkımızda - Kartezya',
            'meta.about.description': '15+ yıllık kurumsal yazılım mühendisliği deneyimiyle Kartezya; güvenli, ölçeklenebilir mimariler, büyük veri sistemleri ve SLA tabanlı BT çözümleri sunar.',
            'meta.services.title': 'Hizmetlerimiz - Kartezya',
            'meta.services.description': 'Kartezya; danışmanlık, proje yönetimi, altyapı hizmetleri ve dijital dönüşüm çözümleri sunar.',
            'meta.contact.title': 'İletişim - Kartezya',
            'meta.contact.description': 'Kartezya ile iletişime geçin. İstanbul Buyaka İş Kuleleri ofis adresimizi inceleyin veya bize mesaj bırakın.',
            'meta.serviceConsulting.title': 'Danışmanlık Hizmetleri - Kartezya',
            'meta.serviceConsulting.description': 'Kartezya Teknoloji olarak mimari, yazılım geliştirme ve büyük veri alanlarında uzman danışmanlık hizmetleri sunuyoruz.',
            'meta.serviceDigital.title': 'Dijital Dönüşüm - Kartezya',
            'meta.serviceDigital.description': 'Kartezya Dijital Dönüşüm çözümleriyle iş süreçlerinizi optimize edin, müşteri memnuniyetini artırın ve yenilikçi bir kültür oluşturun.',
            'meta.serviceInfrastructure.title': 'Altyapı Hizmetleri - Kartezya',
            'meta.serviceInfrastructure.description': '7/24 kesintisiz operasyonlar, bulut entegrasyonları ve büyük veri yükleri için güvenli, hızlı ve ölçeklenebilir altyapılar tasarlıyoruz.',
            'meta.serviceProject.title': 'Proje Yönetimi - Kartezya',
            'meta.serviceProject.description': 'Agile, Waterfall ve hibrit metodolojilerle Kartezya’dan uçtan uca BT proje yönetimi çözümleri.',
            'meta.projectHr.title': 'Kartezya HR - İK Yönetim Sistemi - Kartezya',
            'meta.projectHr.description': 'Kartezya HR İK Yönetim Sistemi ile çalışanlarınızı, departmanları, izin taleplerini, masrafları ve kurumsal etkinlikleri kolayca yönetin.',
            'meta.projectKspeaker.title': 'KSpeaker - Yapay Zeka İngilizce Konuşma Partneri - Kartezya',
            'meta.projectKspeaker.description': 'Kartezya tarafından geliştirilen yapay zeka destekli konuşma partneri KSpeaker ile İngilizce konuşma becerilerinizi doğal bir şekilde geliştirin.',
            'meta.careers.title': 'Açık Pozisyonlar ve Kariyer - Kartezya',
            'meta.careers.description': 'Kartezya Teknoloji kariyer fırsatlarını inceleyin ve çevik yazılım ekibimize katılmak için genel başvuru yapın.',
            'meta.privacy.title': 'Gizlilik Politikası ve KVKK Aydınlatma Metni - Kartezya',
            'meta.privacy.description': 'Kartezya Teknoloji’nin 6698 sayılı KVKK kapsamında kişisel verilerinizi nasıl topladığını, işlediğini ve koruduğunu inceleyin.',
            'meta.terms.title': 'Kullanım Koşulları - Kartezya',
            'meta.terms.description': 'Kartezya Teknoloji web sitesi ve dijital hizmetlerinin kullanımına ilişkin koşul ve şartlar.',

            // Navigation & Common
            'nav.home': 'Ana Sayfa',
            'nav.about': 'Hakkımızda',
            'nav.services': 'Hizmetler',
            'nav.projects': 'Ürünlerimiz',
            'nav.contact': 'İletişim',
            'nav.openMenu': 'Menüyü Aç',
            'nav.closeMenu': 'Menüyü Kapat',
            'nav.langSwitcher': 'Dil seçimi',

            'common.freeConsultation': 'Ücretsiz Ön Görüşme Planla',
            'common.ourServices': 'Hizmetlerimiz',
            'common.moreDetails': 'Detaylı Bilgi',
            'common.seeAllServices': 'Tüm Hizmetleri Gör',
            'common.openPositions': 'Açık Pozisyonlar',
            'common.contactUs': 'Bize Ulaşın',
            'common.otherServices': 'Diğer Hizmetler',
            'common.needHelp': 'Yardıma mı ihtiyacınız var?',
            'common.needHelpDesc': 'Herhangi bir konuda desteğe ihtiyacınız varsa bizimle iletişime geçmekten çekinmeyin.',
            'common.whatClientsSay': 'MÜŞTERİLERİMİZ NE DİYOR',
            'common.hearGlobalClients': 'Global Müşterilerimizin Görüşleri',
            'testimonials.t1.quote': '“Kartezya’nın yazılım mimarisi ve büyük veri danışmanlığı sayesinde kritik sistemlerimizi günlük operasyonlarımızı kesintiye uğratmadan modernize ettik. Çevik yaklaşımları ve şeffaf iletişimleri her aşamada fark yarattı.”',
            'testimonials.t1.author': 'BT Direktörü',
            'testimonials.t1.role': 'Bankacılık ve Finans Sektörü',
            'testimonials.t2.quote': '“Altyapı tasarımından 7/24 kesintisiz operasyonel sürekliliğe kadar Kartezya ekibi, en yoğun trafik dönemlerimizi sorunsuz karşılayan ölçeklenebilir bir bulut mimarisi kurdu.”',
            'testimonials.t2.author': 'Teknoloji ve Altyapı Lideri',
            'testimonials.t2.role': 'E-Ticaret ve Perakende Sektörü',
            'testimonials.t3.quote': '“Kartezya ile çalışmak dijital dönüşüm yol haritamızı ciddi ölçüde hızlandırdı. İş süreçlerimizi yakından anlayarak ihtiyaçlarımıza özel yazılım çözümlerini zamanında ve bütçe dahilinde teslim ettiler.”',
            'testimonials.t3.author': 'Dijital Dönüşüm Yöneticisi',
            'testimonials.t3.role': 'Sigorta ve Kurumsal Sektör',
            'common.ctaTitle': 'Kartezya; hızlı çözümleri, güvenilir iş ortaklığı ve çözüm odaklı yaklaşımıyla yanınızda.',

            // Footer
            'footer.desc': 'Yazılım geliştirme, büyük veri ve içerik yönetimi alanlarında uzmanlaşmış, çözüm odaklı bir danışmanlık firmasıyız. Müşteri odaklı yaklaşımımızla yüksek kaliteli ve sürdürülebilir çözümler sunuyoruz.',
            'footer.quickLinks': 'Hızlı Bağlantılar',
            'footer.contact': 'İletişim',
            'footer.copyright': '&copy; Telif Hakkı 2026 Kartezya. Tüm hakları saklıdır.',
            'footer.terms': 'Kullanım Koşulları',
            'footer.privacy': 'Gizlilik Politikası',

            // Index - Hero
            'home.hero.slide1.subtitle': 'Kurumsal Yazılım ve Mimari',
            'home.hero.slide1.title': 'Ölçeklenebilir Yazılım ve Büyük Veri Çözümleri',
            'home.hero.slide1.desc': 'Finans, telekom ve e-ticaret liderleri için yüksek performanslı web sistemleri, mikroservis mimarileri ve büyük veri platformları geliştiriyoruz.',
            'home.hero.slide2.subtitle': 'Dijital Dönüşüm ve Altyapı',
            'home.hero.slide2.title': '7/24 Kesintisiz Bulut Altyapısı ve Güvenlik',
            'home.hero.slide2.desc': 'İş süreçlerinizi modernize ediyor, yüksek erişilebilirlikli bulut altyapıları ve uçtan uca proje yönetimiyle operasyonel verimliliğinizi artırıyoruz.',
            'home.hero.slide3.subtitle': 'Yapay Zeka ve SaaS Ürünleri',
            'home.hero.slide3.title': 'KSpeaker ve Kartezya HR ile Yeni Nesil Ürünler',
            'home.hero.slide3.desc': 'Yapay zeka destekli dil öğrenme uygulaması KSpeaker ve bulut tabanlı kurumsal İK platformu Kartezya HR ile kendi teknoloji ürünlerimizi üretiyoruz.',
            'home.hero.slide3.ctaPrimary': 'Ürünlerimizi İnceleyin',
            'home.hero.slide3.ctaSecondary': 'Demo Talep Edin',

            // Index - Intro
            'home.intro.expLabel': 'Yıllık deneyim',
            'home.intro.subtitle': 'Biz kimiz?',
            'home.intro.title': 'BT Çözümleri ve Hizmetleri için Uzmanlaşmış Teknoloji',
            'home.intro.desc': '15 yılı aşkın kurumsal mühendislik deneyimimizle çevik geliştirme hızını kurumsal güvenilirlik ve süreç olgunluğuyla birleştiriyoruz. Bankacılık, telekomünikasyon ve perakende sektörlerinin lider kurumları için kritik web sistemleri, yazılım mimarileri, içerik yönetim platformları, büyük veri ekosistemleri ve uzman BT danışmanlığı sunuyoruz.',
            'home.intro.item1': 'Kurumsal teslimat ve SLA disiplini',
            'home.intro.item2': 'Güvenlik odaklı mimari ve KVKK uyumu',
            'home.intro.item3': 'Şeffaf iletişim ve kapsamlı dokümantasyon',
            'home.intro.item4': 'Bankacılık ve telekomda kanıtlanmış deneyim',
            'home.intro.item5': 'Uzun vadeli stratejik teknoloji ortaklığı',
            'home.intro.quote': '"Modern bilişim teknolojilerini etkin şekilde kullanarak güvenilir ve yüksek kaliteli hizmet sunan, müşterilerini ve insan kaynağını en değerli varlığı olarak gören, yüksek marka değerine sahip ve sürekli büyüyen lider bir yazılım şirketi olmayı hedefliyoruz."',

            // Index - Leadership, Experts & Company Scale
            'home.team.subtitle': 'YÖNETİM EKİBİ VE UZMANLARIMIZ',
            'home.team.title': 'Projelerinizin Arkasındaki İnsanlar ve Uzman Kadromuz',
            'home.team.m1.label': 'Kuruluş',
            'home.team.m1.sub': '2009’dan beri kurumsal güven',
            'home.team.m2.label': 'Şirket Büyüklüğü',
            'home.team.m2.sub': '51 – 200 çalışan, uzman kadro',
            'home.team.m3.label': 'Tamamlanan Proje',
            'home.team.m3.sub': 'Bankacılık, telekom ve e-ticaret',
            'home.team.m4.label': 'Kurumsal Müşteri',
            'home.team.m4.sub': 'Uzun vadeli stratejik iş ortaklığı',
            'home.team.t1.badge': 'Yönetim Ekibi',
            'home.team.t1.title': 'Kurucu Yönetim ve Kıdemli Teknoloji Liderleri',
            'home.team.t1.desc': '2009’dan bu yana Kartezya’ya sahadan gelen teknik liderlikle yön veren yönetim ekibimiz; kritik mimari kararlar, kurumsal yönetişim ve üst düzey paydaş iletişiminde bizzat yer alır.',
            'home.team.t1.tag1': 'Kurumsal Yönetişim',
            'home.team.t1.tag2': 'CTO Danışmanlığı',
            'home.team.t1.tag3': 'Üst Düzey Teslimat',
            'home.team.t2.badge': 'Çekirdek Mühendislik',
            'home.team.t2.title': 'Yazılım Mimarları ve Kıdemli Geliştiriciler',
            'home.team.t2.desc': 'Yüksek hacimli bankacılık, sigorta ve perakende sistemlerinde deneyimli kıdemli mimarlar ve full-stack mühendisler. Çevik ekiplerimiz, Agile/Scrum standartlarıyla iç ekiplerinize hızla entegre olur.',
            'home.team.t2.tag1': 'Mikroservisler',
            'home.team.t2.tag2': 'Adanmış Ekipler',
            'home.team.t2.tag3': 'Güvenli SDLC',
            'home.team.t3.badge': 'Veri ve Yapay Zeka',
            'home.team.t3.title': 'Büyük Veri ve Yapay Zeka Uzmanları',
            'home.team.t3.desc': 'Gerçek zamanlı veri akış hatları, büyük ölçekli analitik platformlar ve KSpeaker gibi özgün yapay zeka ürünlerini geliştiren deneyimli veri mühendisleri ve yapay zeka uzmanları.',
            'home.team.t3.tag3': 'Uygulamalı Yapay Zeka',
            'home.team.t4.badge': 'PMO ve Altyapı',
            'home.team.t4.title': 'Proje Yöneticileri, Bulut ve SLA Mühendisleri',
            'home.team.t4.desc': 'Zamanında ve bütçeye uygun teslimat, kesintisiz geçiş (zero-downtime), KVKK uyumu ve 7/24 operasyonel süreklilik sağlayan deneyimli proje yöneticileri ve altyapı uzmanları.',
            'home.team.t4.tag2': 'Bulut & DevOps',
            'home.team.ctaText': 'Projenizde bizzat görev alacak kıdemli mühendis ve danışmanlarımızla tanışmak ister misiniz?',
            'home.team.ctaBtn': 'Uzman Ekibimizle Tanışın',

            // Index & Services - Service Cards
            'home.services.subtitle': 'Hizmetlerimiz',
            'home.services.title': 'Geniş Kapsamlı BT Hizmetleri Sunuyoruz',
            'services.consulting.title': 'Danışmanlık Hizmetleri',
            'services.consulting.excerpt': 'Yazılım mimarisi, uzman geliştirici kaynağı ve büyük veri ekosistemleri (Hadoop, Spark, Kafka) alanlarında verimli, ölçeklenebilir ve güvenli kurumsal sistemler kurmanıza destek oluyoruz.',
            'services.project.title': 'Proje Yönetimi',
            'services.project.excerpt': 'Agile, Waterfall veya hibrit metodolojilerle yerinde ya da uzaktan uçtan uca BT proje yönetimi; zamanında, bütçe dahilinde ve tam şeffaflıkla teslimat.',
            'services.infrastructure.title': 'Altyapı Hizmetleri',
            'services.infrastructure.excerpt': 'Yüksek trafikli ve kritik iş operasyonlarınızın 7/24 kesintisiz çalışması için tasarlanmış yüksek erişilebilirlikli bulut, veri merkezi, ağ ve felaket kurtarma altyapıları.',
            'services.digital.title': 'Dijital Dönüşüm',
            'services.digital.excerpt': 'Operasyonlarınızı modernize etmek ve kalıcı rekabet avantajı oluşturmak için stratejik teknoloji yol haritaları, iş süreçleri otomasyonu, bulut entegrasyonu ve ileri veri analitiği.',

            // Index - Best Tech
            'home.tech.subtitle': 'teknoloji endeksi',
            'home.tech.title': 'Teknoloji Çözümlerinde Her Zaman En İyisiyiz',
            'home.tech.desc': 'Yüksek müşteri memnuniyeti oranımızla BT yönetiminden dijital dönüşüme kadar geniş bir yelpazede özelleştirilmiş çözümler sunuyoruz. Deneyimli ekibimiz ve modern altyapımızla projelerinizi zamanında ve bütçeniz dahilinde tamamlıyoruz.',
            'home.tech.expTitle': 'Deneyim',
            'home.tech.expDesc': 'Uzman ekibimizle projelerinizi başarıya ulaştırıyoruz.',
            'home.tech.supportTitle': 'Hızlı Destek',
            'home.tech.supportDesc': 'Sorunlarınıza anında ve kalıcı çözümler üretiyoruz.',
            'home.tech.skill1': 'BT Yönetimi ve SLA Operasyonları',
            'home.tech.skill1.desc': 'Proaktif izleme, olay yönetimi ve 7/24 kesintisiz operasyonel süreklilik.',
            'home.tech.skill1.tag': '7/24 SLA',
            'home.tech.skill2': 'Veri Güvenliği ve Uyumluluk',
            'home.tech.skill2.desc': 'KVKK uyumlu güvenlik mimarileri, erişim kontrolü ve dayanıklı yedekleme.',
            'home.tech.skill2.tag': 'KVKK / Güvenlik',
            'home.tech.skill3': 'Ölçeklenebilir Teknoloji Çözümleri',
            'home.tech.skill3.desc': 'Bulut tabanlı mimariler, mikroservisler ve yüksek hacimli büyük veri sistemleri.',
            'home.tech.skill3.tag': 'Bulut & Veri',

            // Index - Process
            'home.process.subtitle': 'Çalışma Sürecimiz',
            'home.process.title': '3 kolay adımda BT çözümlerinize kavuşun',
            'home.process.step1.title': 'Hikayenizi Anlamak',
            'home.process.step1.desc': 'Markanızın hikayesini ve hedeflerini dinleyerek ihtiyaçlarınızı anlıyoruz. Doğru analizle başarılı bir iş ortaklığı planlıyoruz.',
            'home.process.step2.title': 'Yazılım Çözümlerini Özelleştirmek',
            'home.process.step2.desc': 'Yazılım ihtiyaçlarınızı belirliyor ve size özel çözümler sunuyoruz. E-ticaret ve dijital pazarlama gibi alanlarda hızlı geliştirmeler sağlıyoruz.',
            'home.process.step3.title': 'Sürekli Destek Sağlamak',
            'home.process.step3.desc': 'Uzman ekibimiz, teknik destek ve sürekli iyileştirmelerle müşteri etkileşiminizi artırmanıza ve iş hedeflerinizi büyütmenize yardımcı olur.',

            // Index - FAQ
            'home.faq.subtitle': 'SIKÇA SORULAN SORULAR',
            'home.faq.title': 'Ekibimize sormak istediğiniz bir sorunuz mu var?',
            'home.faq.q1': 'Yazılım danışmanlığı tam olarak nedir?',
            'home.faq.a1': 'Yazılım danışmanlığı; işletmenizin ihtiyaçlarına özel yazılım çözümleri geliştiren, mevcut sistemlerinizi optimize eden ve dijital dönüşüm stratejileri oluşturan bir hizmettir. Uzman ekibimiz projelerinizin her aşamasında size rehberlik eder ve en uygun teknolojik çözümleri sunar.',
            'home.faq.q2': 'Hangi sektörlere yazılım danışmanlığı hizmeti veriyorsunuz?',
            'home.faq.a2': 'Finans, sağlık, perakende, eğitim, lojistik ve e-ticaret gibi birçok farklı sektöre yazılım danışmanlığı hizmeti sunuyoruz. Sektörünüze uygun teknoloji ve yöntemlerle ihtiyacınız olan özelleştirilmiş çözümleri sağlıyoruz.',
            'home.faq.q3': 'Yazılım projelerinde nasıl bir süreç izliyorsunuz?',
            'home.faq.a3': 'Projelerimizde öncelikle ihtiyaçlarınızı analiz ediyor, ardından detaylı bir plan hazırlıyoruz. Bu süreç tasarım, geliştirme, test ve teslimat aşamalarını kapsar. Teslimat sonrası destek ve bakım hizmetlerimizle projenizin her zaman sorunsuz çalışmasını sağlıyoruz.',
            'home.faq.q4': 'Yazılım danışmanlığı hizmetlerinizin maliyeti nedir?',
            'home.faq.a4': 'Maliyetler; projenizin kapsamına, teknik gereksinimlerine ve süresine göre değişiklik gösterir. Size en uygun çözümü sunabilmek için ücretsiz bir ön görüşme gerçekleştiriyor ve projenize özel teklif hazırlıyoruz.',
            'home.faq.ctaText': 'Projenizi birlikte değerlendirelim. Ücretsiz ilk görüşme planlayın ve size özel teklifinizi alın.',

            // Index - Portfolio & Ticker
            'home.works.subtitle': 'ÜRÜNLERİMİZ VE PROJELERİMİZ',
            'home.works.title': 'Kartezya Tarafından Geliştirilen Ürünler',
            'home.works.p1.cat': 'Mobil Uygulama • Yapay Zeka',
            'home.works.p1.name': 'KSpeaker',
            'home.works.p1.tagline': 'Yapay Zeka İngilizce Konuşma Partneri',
            'home.works.p1.desc': 'Sizi dinleyen, doğal yanıtlar veren ve telaffuzunuzu anlık geliştiren yapay zeka sesli partneriyle dilediğiniz an akıcı İngilizce pratiği yapın.',
            'home.works.p1.t1': 'iOS App Store’da Yayında',
            'home.works.p1.t2': 'Gerçek Zamanlı Sesli Yapay Zeka Pratiği',
            'home.works.p1.t3': 'Anlık Telaffuz ve Dilbilgisi Analizi',
            'home.works.p2.cat': 'Bulut SaaS • Kurumsal İK',
            'home.works.p2.name': 'Kartezya HR',
            'home.works.p2.tagline': 'Kurumsal İK Yönetim Sistemi',
            'home.works.p2.desc': 'Çalışan rehberi, departman organizasyonu, izin onay akışları, masraf takibi ve kurumsal etkinlik yönetimini tek bir bulut panelinde birleştirin.',
            'home.works.p2.t1': 'Bulut Tabanlı Kurumsal SaaS Altyapısı',
            'home.works.p2.t2': 'Otomatik İzin Onay ve Masraf Akışları',
            'home.works.p2.t3': 'Türkçe ve İngilizce Çoklu Dil Desteği',
            'home.works.cta': 'Ürün Detaylarını İncele',
            'home.ticker.title': 'KARTEZYA’YA GÜVENEN 15+ ŞİRKETE KATILIN',

            // About Page
            'about.intro.subtitle': 'Biz kimiz',
            'about.intro.title': 'BT Çözümleri ve Hizmetleri için Özel Teknoloji',
            'about.intro.desc': '15 yılı aşkın kurumsal yazılım mühendisliği deneyimimizle çevik çalışma hızını bankaların ve büyük ölçekli kurumların talep ettiği yönetişim, bilgi güvenliği ve süreklilik standartlarıyla birleştiriyoruz. Web sistemleri, yazılım mimarisi, içerik yönetimi, büyük veri ve uzman yazılım danışmanlığı alanlarında kritik projeler teslim ediyoruz.',
            'about.intro.quote': '"Modern bilişim teknolojilerini etkin kullanarak güvenilir ve yüksek kaliteli hizmet sunan, müşterilerini ve insan kaynağını en değerli varlığı olarak gören, yüksek marka değeriyle sürekli büyüyen lider bir yazılım şirketi olmayı hedefliyoruz."',
            'about.stats.subtitle': 'Hayallerinizi Birlikte İnşa Edelim',
            'about.stats.title': 'Neler Sunuyoruz',
            'about.stats.s1': 'Mutlu Müşteri',
            'about.stats.s2': 'Hazır Proje',
            'about.stats.s3': 'Aktif Müşteri',
            'about.stats.s4': 'Tamamlanan Proje',
            'about.values.subtitle': 'teknoloji endeksi',
            'about.values.title': 'Teknoloji Çözümlerinde Her Zaman En İyisiyiz',
            'about.values.desc': 'Müşteri ihtiyaçlarını anlayan, en uygun çözüm ve değer önerilerini sunan, modern teknolojilerle çalışan ve müşteri memnuniyetini ön planda tutan maliyet etkin ve sonuç odaklı bir yazılım şirketiyiz. Yüksek teknik kapasiteye sahip, sürekli gelişen ve çözüm odaklı bir ekibiz.',
            'about.process.p1.title': 'Müşteri İletişimi',
            'about.process.p1.desc': 'Proje yaşam döngüsü boyunca hedefler, zaman çizelgesi ve bütçe konusunda proaktif ve şeffaf bilgilendirme.',
            'about.process.p2.title': 'Profesyonel BT Hizmetleri ve Planlama',
            'about.process.p2.desc': 'Kaynak planlaması, kilometre taşlarının belirlenmesi ve gerçekçi teslimat hedeflerinin oluşturulması.',
            'about.process.p3.title': 'Geliştirme Süreci',
            'about.process.p3.desc': 'Agile/Scrum standartlarında modern araçlar ve temiz yazılım mimarilerinin kullanılması.',
            'about.process.p4.title': 'Test, Teslimat ve Destek',
            'about.process.p4.desc': 'Titiz kalite kontrolleri, kesintisiz entegrasyon ve güçlü SLA teknik desteği.',
            'about.skills.title': 'Temel Yetkinlikler ve Teknoloji Yığını',
            'about.skills.s1': 'BT Yönetimi',
            'about.skills.s1.tag': 'SLA & Operasyon',
            'about.skills.s2': 'Mimari Danışmanlık',
            'about.skills.s2.tag': 'Mikroservis',
            'about.skills.s3': 'Mobil Uygulamalar',
            'about.skills.s3.tag': 'iOS & Android',
            'about.skills.s4': 'UX/UI Tasarım',
            'about.skills.s4.tag': 'Ürün Tasarımı',
            'about.skills.s5': 'Büyük Veri (Hadoop, Cassandra, Spark)',
            'about.skills.s5.tag': 'Veri Müh.',
            'about.skills.s6': 'Web Teknolojileri',
            'about.skills.s6.tag': 'Full-Stack',
            'about.skills.s7': 'Proje Yönetimi',
            'about.skills.s7.tag': 'Agile / Scrum',
            'about.skills.s8': 'Dijital Dönüşüm',
            'about.skills.s8.tag': 'Kurumsal',

            // Services Overview Page
            'servicesPage.sub1': 'Modernizasyon',
            'servicesPage.sub2': 'BT Altyapısı',
            'servicesPage.sub3': 'BT Yönetimi',
            'servicesPage.sub4': 'BT Danışmanlığı',

            // Contact Page
            'contact.subtitle': 'İLETİŞİM BİLGİLERİMİZ',
            'contact.title': 'Bize Buradan Ulaşabilirsiniz',
            'contact.desc': 'Aşağıdaki kanalları kullanarak bizimle iletişime geçebilirsiniz.',
            'contact.location': 'Konum',
            'contact.support': 'Destek',
            'contact.emailUs': 'E-posta Gönderin',
            'contact.form.title': 'Mesajınızı bırakın',
            'contact.form.badge': 'Ücretsiz İlk Görüşme ve Proje Analizi',
            'contact.form.desc': 'E-posta adresiniz hiçbir yerde yayınlanmaz ve üçüncü taraflarla paylaşılmaz. Zorunlu alanlar * ile işaretlenmiştir.',
            'contact.form.firstName': 'Adınız *',
            'contact.form.firstNamePh': 'Adınız*',
            'contact.form.lastName': 'Soyadınız *',
            'contact.form.lastNamePh': 'Soyadınız*',
            'contact.form.phone': 'Telefon Numaranız *',
            'contact.form.phonePh': 'Telefon Numaranız*',
            'contact.form.email': 'E-posta Adresiniz *',
            'contact.form.emailPh': 'E-posta adresiniz*',
            'contact.form.message': 'Mesajınız *',
            'contact.form.messagePh': 'Mesajınız...',
            'contact.form.submit': 'Gönder',
            'contact.form.sending': 'Gönderiliyor...',
            'contact.form.errorRequired': 'Lütfen tüm zorunlu alanları doldurun.',
            'contact.form.errorServer': 'Mesajınız şu anda gönderilemedi. Lütfen tekrar deneyin veya info@kartezya.com adresine e-posta gönderin.',
            'contact.form.errorRateLimit': 'Çok fazla istek gönderildi. Lütfen birkaç dakika bekleyip tekrar deneyin.',
            'contact.form.success': 'Mesajınız başarıyla gönderildi! En kısa sürede sizinle iletişime geçeceğiz.',

            // Service Consulting Page
            'sc.h2': 'Başarınız için Danışmanlık Hizmetleri',
            'sc.p1': 'Kartezya Teknoloji olarak mimari, yazılım geliştirme ve büyük veri dahil birçok alanda uzman danışmanlık hizmetleri sunuyoruz. Amacımız, işletmenizin özgün ihtiyaçlarına uygun verimli, ölçeklenebilir ve güvenli sistemler kurmanıza yardımcı olmaktır. Yazılım tasarımınızı optimize etmek, ek geliştirici kaynağına ulaşmak veya büyük ölçekli veri yönetimi konusunda rehberlik almak istiyorsanız deneyimli ekibimiz her adımda yanınızda.',
            'sc.p2': 'Danışmanlık hizmetlerimizin kısa bir özeti aşağıdadır:',
            'sc.s1.h3': '1. Mimari Danışmanlık',
            'sc.s1.p': 'Mimari danışmanlık, yazılım projelerinizin başarısını güvence altına almada kritik bir rol oynar. Kapsamlı hizmetimiz şunları içerir:',
            'sc.s1.li1': '<strong>Yazılım Tasarımı ve Geliştirme:</strong> Sistem modüllerinin doğru şekilde geliştirilmesini sağlayarak yazılımınızın mimari tasarımını üstleniyoruz.',
            'sc.s1.li2': '<strong>Sektör Standartlarına Uyumluluk:</strong> Tasarladığımız tüm sistemlerin sektör standartlarına ve en iyi uygulamalara uygun olmasını sağlıyoruz.',
            'sc.s1.li3': '<strong>Sistem Performansı, Güvenlik ve Ölçeklenebilirlik:</strong> Uzun vadeli başarı için sistemlerinizin performansını, güvenliğini ve ölçeklenebilirliğini optimize ediyoruz.',
            'sc.s1.li4': '<strong>Sürdürülebilirlik:</strong> Yalnızca verimli değil, gelecekteki büyümeye de uyumlu sürdürülebilir sistemler inşa ediyoruz.',
            'sc.s1.li5': '<strong>Teknoloji Seçimi ve Altyapı Tasarımında İş Birliği:</strong> Doğru teknoloji yığınının seçiminden altyapı tasarımına kadar mimarinin proje hedeflerinizle tam uyumlu olması için sizinle yakın çalışıyoruz.',
            'sc.s2.h3': '2. Yazılım Geliştirme Danışmanlığı',
            'sc.s2.p': 'Yazılım geliştirme sürecinde ek geliştiricilere veya uzmanlık gerektiren yetkinliklere ihtiyaç duyabilirsiniz. Bu durumlarda projenizi hızlandırmak için dış kaynak (outsourcing) hizmetleri sunuyoruz:',
            'sc.s2.li1': '<strong>Dış Kaynak Uzmanlığı:</strong> Projenizin özel ihtiyaçlarını karşılayacak yetkin geliştiriciler sağlayarak geliştirme sürecini hızlandırıyoruz.',
            'sc.s2.li2': '<strong>Uzman Ekip Desteği:</strong> İhtiyaç duyduğunuz yazılım geliştirme süreçlerini uzman ekibimizle üstlenerek projenin sorunsuz ilerlemesini sağlıyoruz.',
            'sc.s2.li3': '<strong>Modern Metodolojiler:</strong> Verimliliği artırmak ve projenizin zamanında tamamlanmasını sağlamak için Agile ve Scrum metodolojilerinden yararlanıyoruz.',
            'sc.s2.li4': '<strong>Kısalan Proje Süreleri:</strong> Dış kaynak kullanımıyla bütçenizi optimize etmenize ve projenin tamamlanma süresini kısaltmanıza yardımcı oluyoruz.',
            'sc.s3.h3': '3. Büyük Veri (Big Data) Danışmanlığı',
            'sc.s3.p': 'Büyük veri yönetimi, artan veri hacimlerini ve karmaşık veri yapılarını etkin şekilde işlemek için özel bilgi ve uzmanlık gerektirir:',
            'sc.s3.li1': '<strong>Veri Toplama, Depolama ve İşleme:</strong> Verinin toplanmasından depolanmasına, işlenmesine ve analizine kadar tüm Büyük Veri sürecinde size rehberlik ediyoruz.',
            'sc.s3.li2': '<strong>Teknoloji Önerileri:</strong> İhtiyaçlarınıza en uygun teknolojileri belirlemenize yardımcı oluyor ve uygulama konusunda kapsamlı öngörüler sunuyoruz.',
            'sc.s3.li3': '<strong>Altyapı Değerlendirmesi:</strong> Mevcut altyapınızı değerlendiriyor ve verimli veri yönetimi için mimari tasarım desteği sağlıyoruz.',
            'sc.s3.li4': '<strong>Ekosistem Araçları Entegrasyonu:</strong> Apache Hadoop, Apache Spark ve Apache Kafka dahil Büyük Veri ekosistemindeki en uygun araçları seçip uygulamanıza yardımcı oluyoruz.',
            'sc.s3.li5': '<strong>Özel Çözümler ve Uygulama Yönetimi:</strong> Proje hedeflerinize uygun özel Büyük Veri çözümleri oluşturuyor ve fikirden canlıya geçişe kadar süreci yönetiyoruz.',
            'sc.cta.h3': 'Daha Fazla Bilgi İçin Bize Ulaşın',
            'sc.cta.p': 'Danışmanlık hizmetlerimiz hakkında daha ayrıntılı bilgi almak veya projenize özel bir çözüm oluşturmak için bugün bizimle iletişime geçin. Ekibimiz ihtiyaçlarınızı analiz etmekten ve projenizin başarısı için en iyi önerileri sunmaktan memnuniyet duyacaktır.',

            // Service Digital Page
            'sd.h2': 'İşinizin Geleceğini Yeniden Tanımlayın',
            'sd.p1': 'Dijital dönüşüm yalnızca yeni teknolojileri benimsemekten ibaret değildir; iş süreçlerinizi optimize etmek, müşteri memnuniyetini artırmak ve işletmenizi ileriye taşıyacak yenilikçi bir kültür oluşturmakla ilgilidir. Kartezya Teknoloji olarak, dijitalleşmenin gücünden yararlanmanız ve sunduğu fırsatlardan en iyi şekilde faydalanmanız için uzman çözümler sunuyoruz.',
            'sd.p2': 'Teknolojik altyapınızı yeniden tasarlayarak operasyonlarınızı sadeleştiriyor, çalışan verimliliğini artırıyor ve iş hedeflerinize ulaşma yolculuğunuzu hızlandırıyoruz. Sektörünüz ne olursa olsun, size özel stratejilerimizle dijital dönüşümün tüm avantajlarını yaşamanızı sağlıyoruz.',
            'sd.h3.1': 'Dijital Dönüşüm Hizmetlerimiz:',
            'sd.s1.h4': '1. Stratejik Teknoloji Planlaması',
            'sd.s1.p': 'Uzun vadeli iş hedeflerinizle uyumlu kapsamlı bir dijital dönüşüm yol haritası oluşturmak için sizinle birlikte çalışıyoruz. Yol haritamız, yapacağınız teknolojik değişikliklerin sürdürülebilir büyümeye katkı sağlamasını güvence altına alır.',
            'sd.s2.h4': '2. İş Süreçleri Otomasyonu',
            'sd.s2.p': 'Verimli dijital çözümlerle manuel ve zaman alan süreçleri sadeleştirip hızlandırın. Tekrarlayan görevleri otomatikleştirerek operasyonel maliyetleri düşürün ve ekibinizin daha stratejik işlere odaklanmasını sağlayın.',
            'sd.s3.h4': '3. Müşteri Deneyimi Çözümleri',
            'sd.s3.p': 'Kesintisiz ve kişiselleştirilmiş deneyimler sunmak üzere tasarlanmış dijital araç ve platformlarla müşteri memnuniyetini artırın. Tutarlı ve yüksek kaliteli etkileşimlerle müşteri sadakati ve uzun vadeli güven oluşturun.',
            'sd.s4.h4': '4. Bulut Teknolojisi Entegrasyonu',
            'sd.s4.p': 'Operasyonel iş yükünü azaltan ve işletmenizin büyümesi için gereken esnekliği sağlayan ölçeklenebilir bulut çözümlerini entegre edin. Altyapınızın çevik kalmasını ve değişen iş taleplerine hızla uyum sağlamasını garanti altına alın.',
            'sd.s5.h4': '5. Siber Güvenlik ve Uyumluluk',
            'sd.s5.p': 'Güçlü siber güvenlik uygulamalarıyla işletmenizi dijital risklere karşı koruyun. Sektörel düzenlemelere uyumluluğu sağlayarak hem şirketinizi hem de müşterilerinizi olası güvenlik açıklarından koruyun.',
            'sd.s6.h4': '6. Veri Yönetimi ve Analitik',
            'sd.s6.p': 'Gelişmiş analitik araçlarıyla değerli verileri eyleme dönüştürülebilir içgörülere çevirin. Bu bilgileri daha akıllı kararlar almak ve stratejik büyümeyi desteklemek için kullanın.',
            'sd.why.h3': 'Neden Dijital Dönüşüm?',
            'sd.why.p': 'Günümüzün hızla değişen iş dünyasında rekabet avantajını korumak için dijital dönüşüm vazgeçilmezdir. İşletmelerin uyumlu kalmasını, üstün hizmet sunmasını ve inovasyonu teşvik etmesini sağlar.',
            'sd.why.li1': '<strong>Verimlilik ve Operasyonel Mükemmellik:</strong> Dijital araçları benimsemek süreçlerinizi sadeleştirerek operasyonlarınızı daha hızlı, çevik ve verimli hale getirir.',
            'sd.why.li2': '<strong>Maliyet Kontrolü:</strong> Teknoloji yatırımları, görevleri otomatikleştirerek ve kaynak kullanımını optimize ederek uzun vadede maliyet tasarrufu sağlar.',
            'sd.why.li3': '<strong>Rekabet Avantajı:</strong> En güncel teknolojilerden yararlanarak yenilik yapın ve rakiplerinizin bir adım önünde olun.',
            'sd.why.li4': '<strong>Müşteri Sadakati:</strong> Müşterilerinizle bağ kuran kişiselleştirilmiş ve sorunsuz deneyimler sunarak güven ve uzun vadeli sadakat oluşturun.',
            'sd.partner.h3': 'Dijital Dönüşümde Stratejik İş Ortağınız',
            'sd.partner.p': 'Kartezya Teknoloji olarak dijital dönüşüm yolculuğunuzda güvenilir iş ortağınız olmaya kararlıyız. İşletmenizin özgün ihtiyaçlarına göre tasarlanmış çözümlerle hızla değişen dijital dünyada öne çıkmanızı sağlıyoruz.',

            // Service Infrastructure Page
            'si.h2': 'Güvenilir ve Ölçeklenebilir Altyapı Çözümleri',
            'si.p1': 'Kartezya Teknoloji olarak sağlam bir altyapının her başarılı projenin temeli olduğunu biliyoruz. Ekibimiz, projelerinizin 7/24 kesintisiz, optimum performans, güvenlik ve güvenilirlikle çalışmasını sağlayan güçlü ve ölçeklenebilir altyapı çözümleri sunar. Yüksek trafik, büyük veri hacimleri veya karmaşık operasyonlar yönetiyor olun; ihtiyaçlarınıza tam uyan bir altyapı tasarlayacak uzmanlığa sahibiz.',
            'si.why.h3': 'Altyapı Neden Bu Kadar Önemlidir?',
            'si.why.p': 'Bir projenin sorunsuz çalışması, optimum performansını koruması ve güvenlik ile güvenilirliği sağlaması için güçlü ve iyi tasarlanmış bir altyapı şarttır:',
            'si.why.li1': '<strong>Her Projenin Omurgası:</strong> Altyapı, projenizin omurgası olarak sorunsuz operasyonları ve kesintisiz hizmet sunumunu güvence altına alır.',
            'si.why.li2': '<strong>Başarı ve Uzun Ömürlülüğü Etkiler:</strong> Altyapınızın kalitesi, projenizin başarısını ve sürdürülebilirliğini doğrudan etkiler; zaman içinde verimliliğini ve büyümesini belirler.',
            'si.why.li3': '<strong>Günlük Operasyonları Destekler:</strong> Güçlü bir altyapı günlük faaliyetleri desteklerken büyüme ve zorluklar karşısında ölçeklenebilirlik, esneklik ve dayanıklılık sağlar.',
            'si.app.h3': 'Altyapı Çözümlerine Yaklaşımımız',
            'si.app.p': 'Altyapının kritik öneminin bilinciyle projelerinizin özgün ihtiyaçlarına göre hızlı, güvenli ve güvenilir çözümler tasarlayıp geliştiriyoruz. Altyapınızın en iyi sonuçları vermesini şu şekilde sağlıyoruz:',
            'si.app.li1': '<strong>1. Yüksek Erişilebilirlik ve Minimum Kesinti:</strong> Planlı ve plansız durumlarda kesintiyi en aza indirerek sistemlerinizin her zaman erişilebilir olmasını önceliklendiriyoruz.',
            'si.app.li2': '<strong>2. Performans Optimizasyonu:</strong> Altyapı çözümlerimiz performanstan ödün vermeden yüksek trafik, büyük veri ve karmaşık operasyonları yönetecek şekilde tasarlanır.',
            'si.app.li3': '<strong>3. Maksimum Güvenlik:</strong> Güvenlik en yüksek önceliğimizdir; altyapınızı tehdit ve zafiyetlere karşı korumak için en güncel güvenlik protokollerini uygularız.',
            'si.app.li4': '<strong>4. Gelecekteki Büyüme için Ölçeklenebilirlik:</strong> Bulut hizmetlerinden fiziksel veri merkezlerine kadar altyapınızı artan ihtiyaçlarınızla birlikte verimli şekilde ölçeklenecek biçimde tasarlıyoruz.',
            'si.e2e.h3': 'Uçtan Uca Altyapı Hizmetleri',
            'si.e2e.p': 'Tüm ihtiyaçlarınızı karşılamak için eksiksiz bir altyapı hizmetleri yelpazesi sunuyoruz:',
            'si.e2e.li1': '<strong>Bulut Hizmetleri:</strong> Büyümenizi destekleyen esnek, ölçeklenebilir ve maliyet etkin bulut altyapı çözümleri.',
            'si.e2e.li2': '<strong>Veri Merkezleri:</strong> Büyük ölçekli veri yönetimini destekleyen güvenilir ve emniyetli veri merkezi altyapısı.',
            'si.e2e.li3': '<strong>Ağ Çözümleri:</strong> Performans, güvenilirlik ve güvenlik için tasarlanmış yüksek hızlı güvenli ağlar.',
            'si.e2e.li4': '<strong>Felaket Kurtarma Planları:</strong> İş sürekliliğini sağlayan ve olası kesintilerin etkisini en aza indiren kapsamlı felaket kurtarma çözümleri.',
            'si.custom.h3': 'Projenize Özel Çözümler',
            'si.custom.p': 'İhtiyaçlarınıza özel altyapı çözümleri tasarlamak için danışmanlık odaklı bir yaklaşım benimsiyoruz. Operasyonel gereksinimlerinizi, trafik hacminizi ve büyüme hedeflerinizi anlamak için kapsamlı bir analizle başlıyor; gelecekteki genişlemelere hazır, özelleştirilmiş mimariler tasarlıyoruz.',
            'si.cta.h3': 'Daha Fazla Bilgi İçin Bize Ulaşın',
            'si.cta.p': 'Altyapı hizmetlerimiz hakkında daha ayrıntılı bilgi almak veya projenize özel bir çözüm tasarlamak için bizimle iletişime geçmekten çekinmeyin. Ekibimiz projenizin başarısı ve uzun ömürlülüğü için gereken uzmanlık ve desteği sunmaya hazırdır.',

            // Service Project Page
            'sp.h2': 'Kartezya Teknoloji ile Uçtan Uca Proje Yönetimi Çözümleri',
            'sp.p1': 'Kartezya Teknoloji olarak projelerinizin başarıyla sonuçlanmasını sağlayan kapsamlı, uçtan uca proje yönetimi çözümleri sunuyoruz. İster lokasyonunuzda yerinde ister uzaktan çalışalım; deneyimli ve özverili ekibimiz projenizin zamanında, bütçe dahilinde ve tanımlanan tüm hedeflere uygun teslim edilmesini sağlar.',
            'sp.p2': 'Açık iletişim, iş birliği ve kalite kontrolüne odaklanarak projenin her aşamasında güvenle ilerlemenize yardımcı oluyoruz. Proje yönetimi hizmetlerimizin temel bileşenleri aşağıdadır.',
            'sp.h3.1': 'Proje Yönetimi Hizmetlerimiz:',
            'sp.s1.h4': '1. Proje Planlama ve Yürütme',
            'sp.s1.p': 'Hem yerinde hem de uzaktan proje planlarının oluşturulması ve uygulanmasında tam destek sağlıyoruz. Ekibinizle yakın iş birliği içinde çalışarak kapsamı, zaman çizelgesini ve kaynak dağılımını netleştiriyoruz.',
            'sp.s2.h4': '2. Kapsamlı Dokümantasyon',
            'sp.s2.p': 'Proje yaşam döngüsü boyunca kapsamlı dokümantasyon temel önceliğimizdir. Proje başlatma belgeleri, kilometre taşlarını gösteren ayrıntılı zaman planları, kaynak yönetimi planları, risk kayıtları ve paydaş şeffaflığı için düzenli ilerleme raporlarını içerir.',
            'sp.s3.h4': '3. Sürekli İzleme ve Kalite Kontrol',
            'sp.s3.p': 'Proje ilerleyişini plan doğrultusunda tutmak için sürekli izliyoruz. Düzenli durum güncellemeleri ve proje gözden geçirmeleriyle olası sorunları proaktif olarak tespit edip gecikmeleri önlüyoruz.',
            'sp.s4.h4': '4. Esnek Proje Yönetimi Metodolojileri',
            'sp.s4.p': 'Projenizin ihtiyaçlarına göre farklı yönetim yaklaşımlarını esnek biçimde uyguluyoruz: yinelemeli geliştirmeler için Agile/Scrum, yapılandırılmış ve ardışık planlar için Waterfall veya her ikisinin güçlü yönlerini birleştiren Hibrit metodolojiler.',
            'sp.s5.h4': '5. Risk Yönetimi ve Problem Çözme',
            'sp.s5.p': 'Aksamaları önlemek için potansiyel riskleri sürecin başında belirleyip değerlendiriyor; risk azaltma stratejileri ve proaktif problem çözme yöntemleriyle beklenmedik zorlukları aşıyoruz.',
            'sp.s6.h4': '6. Ekip Koordinasyonu ve İletişim',
            'sp.s6.p': 'Hedeflerle uyumu sağlamak, zaman çizelgesi bağımlılıklarını koordine etmek ve sorunları hızla çözmek için dahil olan tüm ekiplerle kesintisiz iletişim kanalları kuruyoruz.',
            'sp.why.h3': 'Proje Yönetimi İçin Neden Kartezya Teknoloji?',
            'sp.why.li1': '<strong>Zamanında ve Bütçeye Uygun Teslimat:</strong> Temel odağımız, yüksek kaliteli projeleri zamanında ve belirlenen bütçe dahilinde teslim etmektir.',
            'sp.why.li2': '<strong>Deneyimli Ekip:</strong> Farklı ölçek ve karmaşıklıktaki projeleri yönetme konusundaki derin deneyimimizle proje başarısını artırıyoruz.',
            'sp.why.li3': '<strong>Kanıtlanmış Metodolojiler:</strong> Proje bağlamınıza en uygun şekilde uyarlanmış yaklaşımlar (Agile, Waterfall, Hibrit).',
            'sp.why.li4': '<strong>Kalite Güvencesi:</strong> Proje yaşam döngüsü boyunca uygulanan titiz kalite kontrol süreçleri.',
            'sp.why.li5': '<strong>Şeffaflık ve İş Birliği:</strong> Tüm paydaşları bilgilendiren açık iletişim ve kapsamlı dokümantasyon.',
            'sp.cta.h3': 'Daha Fazla Bilgi İçin Bize Ulaşın',
            'sp.cta.p': 'Proje Yönetimi hizmetlerimiz hakkında daha ayrıntılı bilgi almak veya belirli bir projenizde destek talep etmek için bizimle iletişime geçmekten çekinmeyin. Ekibimiz ihtiyaçlarınızı analiz etmeye ve projenizin başarısı için özel bir çözüm sunmaya hazırdır.',

            // Project HR Page
            'phr.heroTitle': 'Kartezya HR İK Yönetim Sistemi',
            'phr.breadcrumb': 'Kartezya HR',
            'phr.h2': 'Modern İnsan Kaynakları Yönetimi',
            'phr.p1': '<strong>Kartezya HR İK Yönetim Sistemi</strong>’ne hoş geldiniz. Bu platform; işletmelerin temel insan kaynakları operasyonlarını optimize etmesine, otomatikleştirmesine ve düzenlemesine yardımcı olmak üzere tasarlanmış yeni nesil, bulut tabanlı bir İnsan Kaynakları Yönetim Yazılımıdır (HRMS). Çalışan takibi, departman planlaması, izin akışları, masraf takibi ve etkinlik yönetimini tek bir SaaS panelinde birleştirerek iş akışlarını sadeleştirir, evrak yükünü azaltır ve çalışan bağlılığını artırır.',
            'phr.p2': 'İnsan kaynakları süreçlerinizi Kartezya HR’a taşıyarak yönetim ve ekipler arasındaki iletişimi kolaylaştırabilir, masraf ve izin onay sürelerini kısaltabilir ve tüm organizasyon yapınızın güvenli dijital kayıtlarını tutabilirsiniz.',
            'phr.h3.modules': 'Sistem Modülleri ve Özellikleri',
            'phr.m1.h4': '👥 Çalışan Rehberi ve Profil Yönetimi',
            'phr.m1.p': 'Çalışan kayıtlarını kolayca ekleyin, düzenleyin ve arşivleyin. Kişisel bilgileri, özlük dosyalarını, sözleşme detaylarını, performans metriklerini, görev tanımlarını ve ekip atamalarını veri koruma standartlarına uyumlu güvenli bir veritabanında takip edin.',
            'phr.m2.h4': '🏢 Departman ve Pozisyon Organizasyonu',
            'phr.m2.p': 'Hiyerarşik organizasyon yapılarını tanımlayın, birimler oluşturun ve ekip liderleri atayın. Raporlama ilişkilerini görselleştirin ve departmanlar genelinde çalışan kapasitesini dinamik olarak izleyin.',
            'phr.m3.h4': '📅 İzin ve Tatil Yönetimi Akışı',
            'phr.m3.p': 'İzin talebi oluşturma, yönetici onay akışları ve tatil takvimlerini kolaylaştırın. Kartezya HR bireysel izin bakiyelerini otomatik günceller, izin geçmişini tutar ve bordro uyumu için detaylı raporlar üretir.',
            'phr.m4.h4': '💰 Masraf ve Talep Takibi',
            'phr.m4.p': 'Çalışan masraf taleplerinin değerlendirilme sürecini hızlandırın. Çalışanlar faturalarını yükleyip masraf talebi oluşturabilir; yöneticiler ise onay, ret ve ödeme süreçlerini doğrudan panel üzerinden takip edebilir.',
            'phr.m5.h4': '🎉 Kurumsal Etkinlik Planlama ve Duyurular',
            'phr.m5.p': 'Şirket geneli toplantılar, profesyonel webinarlar, atölyeler veya ekip etkinlikleri planlayın. İç duyurular yayınlayın, katılımcı listelerini yönetin ve çalışan katılımını sorunsuz şekilde koordine edin.',
            'phr.demo.h3': 'Demo Talep Edin',
            'phr.demo.p': 'Kartezya HR İK Yönetim Sistemi’ni kurumunuzda kullanmak ister misiniz? Canlı bir demo planlamak için bugün bizimle iletişime geçin. Danışmanlarımız gereksinimlerinizi değerlendirecek ve KHR’yi kurumunuzun ölçeğine ve hedeflerine göre özelleştirecektir.',
            'phr.sidebar.kspeaker': 'KSpeaker Uygulaması',
            'phr.sidebar.otherProjects': 'Tüm Ürünler',
            'phr.info.title': 'Sistem Bilgileri',
            'phr.info.platformLabel': 'Platform:',
            'phr.info.platformVal': 'Bulut SaaS / Web',
            'phr.info.dbLabel': 'Veritabanı:',
            'phr.info.dbVal': 'Güvenli SQL',
            'phr.info.targetLabel': 'Hedef Kitle:',
            'phr.info.targetVal': 'KOBİ ve Kurumsal',
            'phr.info.langLabel': 'Dil:',
            'phr.info.langVal': 'TR, EN Desteği',

            // Project KSpeaker Page
            'pks.heroTitle': 'KSpeaker - Yapay Zeka Konuşma Partneri',
            'pks.breadcrumb': 'KSpeaker Uygulaması',
            'pks.h2': 'KSpeaker ile İngilizcede Ustalaşın',
            'pks.p1': '<strong>KSpeaker</strong>, kişisel konuşma partneriniz olarak hizmet vermek üzere tasarlanmış yenilikçi, yapay zeka destekli bir İngilizce öğrenme uygulamasıdır. Recep Yılmaz tarafından geliştirilen ve Kartezya Teknoloji tarafından desteklenen KSpeaker, dil öğrenenlerin özgüvenli ve akıcı bir şekilde İngilizce konuşmasına yardımcı olmak için gelişmiş doğal dil işleme ve gerçek zamanlı konuşma tanıma teknolojilerini kullanır.',
            'pks.p2': 'Geleneksel ezber yöntemleri yerine KSpeaker doğal ve etkileşimli bir öğrenme döngüsü sunar. Çeşitli konularda sohbet ederek, gerçek zamanlı konuşarak ve anında dilbilgisi ile telaffuz geri bildirimi alarak çekingen konuşmacıdan akıcı bir konuşmacıya doğal şekilde dönüşebilirsiniz.',
            'pks.h3.features': 'Öne Çıkan Uygulama Özellikleri',
            'pks.f1.h4': '1. Gerçek Zamanlı Yapay Zeka Sohbetleri',
            'pks.f1.p': 'Sizi dinleyen, anlayan ve yanıt veren bir yapay zeka ile doğal, açık uçlu sesli sohbetler yapın. Konuşma kaygınızı yenmeniz için gerçek hayattan sosyal ve profesyonel senaryoları simüle eder.',
            'pks.f2.h4': '2. Anlık Geri Bildirim ve Analiz',
            'pks.f2.p': 'Konuşma turlarınızın hemen ardından anlık yazım, telaffuz ve dilbilgisi önerileri alın. KSpeaker hataları tespit eder ve cümle yapınızı ile aksanınızı geliştirmeniz için ipuçları sunar.',
            'pks.f3.h4': '3. Özel Animasyonlu Yapay Zeka Karakterleri',
            'pks.f3.p': 'Farklı aksanlara ve konuşma hızlarına sahip animasyonlu sesli rehberlerle pratik yapın. Öğrenme ortamınızı konforlu hale getirmek için temaları özelleştirebilir, açık veya koyu görünüm seçebilirsiniz.',
            'pks.f4.h4': '4. Sınırsız ve Etkileşimli Konular',
            'pks.f4.p': 'İster iş görüşmesine hazırlanıyor, ister IELTS/TOEFL çalışıyor, ister günlük iş iletişimi pratiği yapıyor ya da seyahate hazırlanıyor olun; KSpeaker her ilgi alanına uygun modüller sunar.',
            'pks.f5.h4': '5. Akıcılık ve İlerleme Takibi',
            'pks.f5.p': 'Günlük pratik alışkanlığını teşvik eden şık bir kontrol paneli üzerinden akıcılık gelişiminizi, konuşma sıklığınızı, özgüven endeksinizi ve aktif kelime dağarcığınızı takip edin.',
            'pks.dl.h3': 'KSpeaker’ı iOS’ta İndirin',
            'pks.dl.p': 'Kişisel yapay zeka partnerinizle bugün İngilizce konuşma pratiği yapmaya başlayın. iPhone cihazlar için kullanılabilir.',
            'pks.dl.btn': "App Store'dan İndirin",
            'pks.sidebar.dlTitle': 'Uygulamayı İndir',
            'pks.sidebar.dlDesc': 'Yapay zeka sesli rehberliğiyle İngilizce pratiğine başlamak için KSpeaker’ı iPhone’unuza indirin.',
            'pks.sidebar.dlBtn': "App Store'dan Edin",

            // Careers Page
            'careers.heroTitle': 'Açık Pozisyonlar',
            'careers.breadcrumb': 'Açık Pozisyonlar',
            'careers.subtitle': 'KARTEZYA’DA KARİYER',
            'careers.title': 'Teknolojinin Geleceğini Bizimle İnşa Edin',
            'careers.desc': 'Kritik web sistemleri, kurumsal yazılım mimarileri, büyük veri platformları ve yapay zeka destekli ürünler geliştiren deneyimli, çevik ve mühendislik odaklı bir ekibiz.',
            'careers.empty.badge': 'Aktif İlan Yok',
            'careers.empty.title': 'Şu anda aktif açık pozisyonumuz bulunmamaktadır',
            'careers.empty.desc': 'Şu an için yayında olan bir iş ilanımız yok; ancak yetenekli yazılım geliştiriciler, mimarlar ve teknoloji tutkunlarıyla tanışmaktan her zaman mutluluk duyarız. Bize genel başvuru gönderebilirsiniz, uygun bir pozisyon açıldığında sizinle iletişime geçeceğiz.',
            'careers.empty.applyBtn': 'Genel Başvuru Yap',
            'careers.empty.cvBtn': 'CV Gönder: info@kartezya.com',
            'careers.perks.subtitle': 'NEDEN KARTEZYA',
            'careers.perks.title': 'Kartezya’da Yaşam ve Kültür',
            'careers.perks.p1.title': 'Çevik Mühendislik Disiplini',
            'careers.perks.p1.desc': 'Hızlı karar alma, şeffaf mühendislik standartları ve her fikrin değer gördüğü iş birlikçi bir ekip ortamı.',
            'careers.perks.p2.title': 'Modern Teknoloji Yığını',
            'careers.perks.p2.desc': 'Bulut mimarileri, büyük veri ekosistemleri, yapay zeka entegrasyonları ve ölçeklenebilir web platformlarında deneyim.',
            'careers.perks.p3.title': 'Sürekli Gelişim',
            'careers.perks.p3.desc': 'Öğrenmeyi, bilgi paylaşımını ve kişisel gelişimi teşvik eden araştırmacı çalışma kültürü.',

            // Privacy Policy & KVKK Page
            'privacy.heroTitle': 'Gizlilik Politikası ve KVKK Aydınlatma Metni',
            'privacy.breadcrumb': 'Gizlilik Politikası',
            'privacy.updated': 'Son Güncelleme: 2026',
            'privacy.h2': 'Kişisel Verilerin Korunması ve Gizlilik Politikası',
            'privacy.intro': 'Kartezya Teknoloji ("Kartezya") olarak web sitemizi ziyaret eden kullanıcılarımızın, müşterilerimizin ve iş ortaklarımızın kişisel verilerinin gizliliğine ve güvenliğine büyük önem veriyoruz. İşbu Gizlilik Politikası ve Aydınlatma Metni, 6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") ve ilgili mevzuat uyarınca hazırlanmıştır.',
            'privacy.s1.h3': '1. Veri Sorumlusu',
            'privacy.s1.p': 'KVKK uyarınca kişisel verileriniz, Veri Sorumlusu sıfatıyla Kartezya Teknoloji tarafından işlenmektedir. Adres: Buyaka, Fatih Sultan Mehmet, İstanbul 34771. E-posta: info@kartezya.com.',
            'privacy.s2.h3': '2. Toplanan Kişisel Veriler ve Toplama Yöntemi',
            'privacy.s2.p': 'Web sitemizi ziyaret ettiğinizde veya iletişim formu aracılığıyla bize ulaştığınızda aşağıdaki kişisel veriler elektronik ortamda toplanabilmektedir:',
            'privacy.s2.li1': '<strong>Kimlik ve İletişim Bilgileri:</strong> İletişim formu aracılığıyla kendi rızanızla paylaştığınız ad, soyad, e-posta adresi ve telefon numarası.',
            'privacy.s2.li2': '<strong>Mesaj ve Talep İçeriği:</strong> Hizmet talebiniz, proje görüşmesi veya genel iş başvurusu kapsamında ilettiğiniz bilgiler.',
            'privacy.s2.li3': '<strong>Teknik ve Tercih Verileri:</strong> Tarayıcınızda yerel olarak saklanan dil tercihi (localStorage) ve sistem güvenliği için standart sunucu erişim kayıtları.',
            'privacy.s3.h3': '3. Kişisel Verilerin İşlenme Amaçları ve Hukuki Sebepleri',
            'privacy.s3.p': 'Kişisel verileriniz; KVKK’nın 5. maddesinde belirtilen hukuki sebeplere (meşru menfaat, bir sözleşmenin kurulması veya ifası, hukuki yükümlülüklerin yerine getirilmesi veya gerekli hallerde açık rıza) dayanarak aşağıdaki amaçlarla işlenmektedir:',
            'privacy.s3.li1': 'İletişim taleplerinizin, hizmet sorularınızın ve demo başvurularınızın yanıtlanması,',
            'privacy.s3.li2': 'Müşteriler, potansiyel müşteriler ve adaylarla iletişim süreçlerinin yürütülmesi,',
            'privacy.s3.li3': 'Bilgi güvenliğinin sağlanması, web sitesi işlevselliğinin ve kullanıcı deneyiminin geliştirilmesi,',
            'privacy.s3.li4': 'Yürürlükteki mevzuattan doğan yasal yükümlülüklerin yerine getirilmesi.',
            'privacy.s4.h3': '4. Kişisel Verilerin Aktarılması',
            'privacy.s4.p': 'Kişisel verileriniz hiçbir şekilde izinsiz pazarlama amacıyla üçüncü taraflarla paylaşılmaz veya satılmaz. Veriler yalnızca yasal zorunluluk halinde yetkili kamu kurumlarıyla ya da iletişim hizmetlerinin güvenli şekilde sunulması için zorunlu olduğu ölçüde teknik altyapı sağlayıcılarıyla paylaşılabilir.',
            'privacy.s5.h3': '5. Veri Güvenliği ve Saklama Süresi',
            'privacy.s5.p': 'Kartezya, kişisel verilerin hukuka aykırı olarak işlenmesini ve yetkisiz erişimi önlemek için gerekli tüm teknik ve idari tedbirleri almaktadır. Kişisel verileriniz, işlenme amacının gerektirdiği süre veya yasal saklama süreleri boyunca muhafaza edilmekte; süre sonunda silinmekte, yok edilmekte veya anonim hale getirilmektedir.',
            'privacy.s6.h3': '6. KVKK’nın 11. Maddesi Kapsamındaki Haklarınız',
            'privacy.s6.p': 'İlgili kişi olarak Kartezya’ya başvurarak her zaman aşağıdaki haklarınızı kullanabilirsiniz:',
            'privacy.s6.li1': 'Kişisel verilerinizin işlenip işlenmediğini öğrenme ve işlenmişse buna ilişkin bilgi talep etme,',
            'privacy.s6.li2': 'İşlenme amacını ve bunların amacına uygun kullanılıp kullanılmadığını öğrenme,',
            'privacy.s6.li3': 'Eksik veya yanlış işlenmiş verilerin düzeltilmesini, KVKK şartları çerçevesinde silinmesini veya yok edilmesini isteme,',
            'privacy.s6.li4': 'Otomatik sistemlerle analiz sonucu aleyhinize bir sonucun ortaya çıkmasına itiraz etme ve hukuka aykırı işleme nedeniyle zarara uğramanız halinde tazminat talep etme.',
            'privacy.s7.h3': '7. Başvuru ve İletişim',
            'privacy.s7.p': 'KVKK kapsamındaki haklarınıza ilişkin taleplerinizi info@kartezya.com adresine e-posta göndererek veya İstanbul ofis adresimize yazılı olarak iletebilirsiniz. Başvurularınız en kısa sürede ve en geç 30 gün içinde sonuçlandırılır.',

            // Terms of Use Page
            'terms.heroTitle': 'Kullanım Koşulları',
            'terms.breadcrumb': 'Kullanım Koşulları',
            'terms.updated': 'Son Güncelleme: 2026',
            'terms.h2': 'Web Sitesi Kullanım Koşulları',
            'terms.intro': 'Kartezya Teknoloji ("Kartezya") web sitesine hoş geldiniz. Bu web sitesine erişerek veya siteyi kullanarak aşağıdaki Kullanım Koşullarını kabul etmiş sayılırsınız. Bu koşulları kabul etmiyorsanız lütfen web sitesini kullanmayınız.',
            'terms.s1.h3': '1. Bilgilerin Kapsamı',
            'terms.s1.p': 'Bu web sitesinde yer alan danışmanlık, yazılım geliştirme, altyapı, proje yönetimi ve dijital dönüşüm hizmetlerine ilişkin tüm içerikler genel bilgilendirme amaçlıdır ve yazılı bir sözleşmeye bağlanmadıkça bağlayıcı ticari teklif niteliği taşımaz.',
            'terms.s2.h3': '2. Fikri Mülkiyet Hakları',
            'terms.s2.p': 'Bu web sitesinde yer alan tüm markalar, logolar, tasarımlar, metinler, grafikler, yazılım arayüzleri ve görsel materyaller Kartezya Teknoloji’ye aittir veya izinli olarak kullanılmaktadır. Önceden yazılı izin alınmaksızın içeriklerin kopyalanması, çoğaltılması, dağıtılması veya ticari amaçla kullanılması yasaktır.',
            'terms.s3.h3': '3. Uygun Kullanım',
            'terms.s3.p': 'Kullanıcılar, web sitesini yalnızca hukuka uygun amaçlarla kullanmayı; sitenin veya altyapısının güvenliğini, bütünlüğünü veya erişilebilirliğini zedeleyecek herhangi bir faaliyette bulunmamayı kabul eder.',
            'terms.s4.h3': '4. Üçüncü Taraf Bağlantıları',
            'terms.s4.p': 'Bu web sitesi üçüncü taraf web sitelerine veya platformlara (LinkedIn, Google Haritalar, App Store vb.) bağlantılar içerebilir. Kartezya, harici sitelerin içerikleri veya gizlilik uygulamaları üzerinde kontrole sahip değildir ve bunlardan sorumlu tutulamaz.',
            'terms.s5.h3': '5. Sorumluluğun Sınırlandırılması',
            'terms.s5.p': 'Kartezya web sitesindeki bilgilerin doğru ve güncel olması için özen göstermekle birlikte, içeriklerin eksiksizliği veya sitenin kesintisiz çalışacağı yönünde garanti vermez. Web sitesinin kullanımından veya kullanılamamasından doğabilecek doğrudan veya dolaylı zararlardan Kartezya sorumlu tutulamaz.',
            'terms.s6.h3': '6. Gizlilik ve Kişisel Veriler',
            'terms.s6.p': 'Bu web sitesi üzerinden kişisel verilerin toplanması ve işlenmesi, Gizlilik Politikası ve KVKK Aydınlatma Metni hükümlerine tabidir. Bilgilerinizi nasıl koruduğumuzu öğrenmek için ilgili sayfayı inceleyebilirsiniz.',
            'terms.s7.h3': '7. Değişiklikler ve Uygulanacak Hukuk',
            'terms.s7.p': 'Kartezya, bu Kullanım Koşullarını önceden bildirimde bulunmaksızın dilediği zaman güncelleme hakkını saklı tutar. İşbu koşullar Türkiye Cumhuriyeti kanunlarına tabi olup, doğabilecek uyuşmazlıklarda İstanbul mahkemeleri ve icra daireleri yetkilidir.',

            // Enterprise Security, Compliance & SLA Governance
            'governance.subtitle': 'KURUMSAL YÖNETİŞİM VE GÜVEN',
            'governance.title': 'Regülasyonlu Sektörler İçin Güvenlik, Uyumluluk ve SLA Standartları',
            'governance.desc': 'Bankacılık, finans, telekomünikasyon ve büyük ölçekli kurumların CTO, satın alma ve bilgi güvenliği ekiplerinin beklentilerini karşılamak üzere yapılandırılmış mühendislik ve destek yaklaşımımız.',
            'governance.g1.title': 'Güvenlik Odaklı Mimari (Security-by-Design)',
            'governance.g1.desc': 'ISO 27001 bilgi güvenliği prensiplerine uyumlu güvenli yazılım geliştirme (SDLC), sıkı erişim kontrolleri, kod incelemeleri ve uçtan uca veri şifreleme.',
            'governance.g1.pill': 'ISO 27001 Uyumlu Yaklaşım',
            'governance.g2.title': 'KVKK ve Regülasyon Uyumu',
            'governance.g2.desc': '6698 sayılı KVKK ve finans sektörüne özgü veri gizliliği gereksinimlerine tam uyumlu, denetlenebilir veri yönetişimi ve saklama politikaları.',
            'governance.g2.pill': 'KVKK Uyumlu',
            'governance.g3.title': 'SLA Tabanlı Destek ve Süreklilik',
            'governance.g3.desc': 'Tanımlı yanıt ve çözüm sürelerine sahip SLA modeli, 7/24 proaktif sistem izleme, kesintisiz (zero-downtime) geçiş süreçleri ve test edilmiş felaket kurtarma planları.',
            'governance.g3.pill': '7/24 SLA Modeli',
            'governance.g4.title': 'Denetlenebilir Kurumsal Teslimat',
            'governance.g4.desc': 'Bankacılık ve telekom projelerinde kanıtlanmış 15+ yıllık teslimat olgunluğu; kapsamlı dokümantasyon, risk yönetimi ve şeffaf kilometre taşı takibi.',
            'governance.g4.pill': '15+ Yıllık Olgunluk'
        }
    };

    function detectInitialLang() {
        try {
            const params = new URLSearchParams(window.location.search);
            const urlLang = (params.get('lang') || '').toLowerCase();
            if (SUPPORTED_LANGS.includes(urlLang)) {
                localStorage.setItem(STORAGE_KEY, urlLang);
                return urlLang;
            }
            const saved = (localStorage.getItem(STORAGE_KEY) || '').toLowerCase();
            if (SUPPORTED_LANGS.includes(saved)) {
                return saved;
            }
            const browserLang = (navigator.language || navigator.userLanguage || '').toLowerCase();
            if (browserLang.startsWith('tr')) {
                return 'tr';
            }
        } catch (e) {
            // Ignore storage access errors
        }
        return DEFAULT_LANG;
    }

    let currentLang = detectInitialLang();

    function t(key) {
        const dict = translations[currentLang] || translations[DEFAULT_LANG];
        if (Object.prototype.hasOwnProperty.call(dict, key)) {
            return dict[key];
        }
        if (Object.prototype.hasOwnProperty.call(translations[DEFAULT_LANG], key)) {
            return translations[DEFAULT_LANG][key];
        }
        return key;
    }

    function applyTranslations() {
        document.documentElement.lang = currentLang;

        // Update page title & meta description if page key is set
        const pageKey = document.body ? document.body.getAttribute('data-i18n-page') : null;
        if (pageKey) {
            const titleKey = 'meta.' + pageKey + '.title';
            const descKey = 'meta.' + pageKey + '.description';
            const dict = translations[currentLang] || translations[DEFAULT_LANG];
            if (dict[titleKey]) {
                document.title = dict[titleKey];
            }
            const metaDesc = document.querySelector('meta[name="description"]');
            if (metaDesc && dict[descKey]) {
                metaDesc.setAttribute('content', dict[descKey]);
            }
        }

        // Plain text nodes
        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            if (!key) return;
            el.textContent = t(key);
        });

        // HTML nodes (with inline tags like <strong> or &copy;)
        document.querySelectorAll('[data-i18n-html]').forEach((el) => {
            const key = el.getAttribute('data-i18n-html');
            if (!key) return;
            el.innerHTML = t(key);
        });

        // Input placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (!key) return;
            el.setAttribute('placeholder', t(key));
        });

        // Aria labels
        document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
            const key = el.getAttribute('data-i18n-aria');
            if (!key) return;
            el.setAttribute('aria-label', t(key));
        });

        // Update language switcher button states
        document.querySelectorAll('.lang-btn[data-lang]').forEach((btn) => {
            const isActive = btn.getAttribute('data-lang') === currentLang;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });

        // Recalculate open FAQ accordion height if text length changed
        document.querySelectorAll('.faq-item.active .faq-content').forEach((content) => {
            content.style.maxHeight = content.scrollHeight + 'px';
        });
    }

    function setLang(lang) {
        const normalized = (lang || '').toLowerCase();
        if (!SUPPORTED_LANGS.includes(normalized)) return;
        currentLang = normalized;
        try {
            localStorage.setItem(STORAGE_KEY, currentLang);
        } catch (e) {
            // Ignore storage errors
        }
        applyTranslations();
        document.dispatchEvent(new CustomEvent('kartezya:langchange', { detail: { lang: currentLang } }));
    }

    function getLang() {
        return currentLang;
    }

    function bindSwitchers() {
        document.querySelectorAll('.lang-btn[data-lang]').forEach((btn) => {
            if (btn.dataset.i18nBound === 'true') return;
            btn.dataset.i18nBound = 'true';
            btn.addEventListener('click', () => {
                setLang(btn.getAttribute('data-lang'));
            });
        });
    }

    function init() {
        bindSwitchers();
        applyTranslations();
    }

    window.KartezyaI18n = {
        t,
        setLang,
        getLang,
        applyTranslations
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
