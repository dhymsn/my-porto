// src/app/data/translations.tsx
export const translations = {
  EN: {
    nav: {
      about: "About",
      stack: "Stack",
      work: "Work",
      experience: "Experience",
    },
    hero: {
      greeting: "Hi, I’m",
      name: "Dhymas Nanda",
      description: "Software Engineer with 3+ years of experience focusing on scalable backend architectures and secure web applications. Continuously growing in modern fullstack development and AI integrations to transform complex business requirements into efficient digital products.",

      terminal: {
        header: "dhymasnanda@prod — ssh",
        hint: "Click a command",

        commands: {
          whoami: "whoami",
          stack: "stack",
          metrics: "metrics",
          ping: "ping",
        },

        whoami: {
          title: "whoami",
          engineer: "Dhymas Nanda",
          focus: "Backend Engineer",
          technologies: "Laravel · Node.js · CodeIgniter",
          specialization: "Enterprise & ERP Systems & E-commerce",
          experience: "3+ years production",
          location: "Bekasi, Indonesia",
        },

        stack: {
          title: "Technical Stack",
          backend: "Laravel, PHP Native, Node.js, CodeIgniter",
          database: "MySQL, PostgreSQL",
          frontend: "React, Next.js, Bootstrap, Tailwind CSS",
          tools: "Git, REST API, Apache",
          status: "Continuously learning",
        },

        metrics: {
          title: "[ Development Metrics ]",
          experience: "3+ years",
          projects: "10+ Projects Delivered",
          focus: "Backend Development",
          architecture: "Scalable Applications",
          status: "Building Digital Products",
        },

        ping: {
          title: "Connection Status",
          backend: "Backend systems operational",
          api: "API services ready",
          database: "Database connection ready",
          response: "Available",
          ready: "Ready to build something great",
        },
      },
    },
    stack: { 
      greeting: "Stack",
      title: "Driven by Continuous Growth",
      subtitle: "I prioritize mastering core technologies deeply over jumping between tools without true expertise.",
    },
    about: {
      greeting: "Profile",
      title: "Engineer delivering reliable end to end digital products.",
      description: "I am a Software Engineer based in Bekasi with over 3 years of experience in the IT industry across software houses, healthcare, IT consulting, and infrastructure. My core focus is backend development using Laravel, CodeIgniter, and Node.js, while expanding into modern fullstack development and AI integrations to turn complex business requirements into efficient, scalable digital products.\n\nMy track record includes developing SmartERP, online registration platforms for regional hospitals, cooperative applications, e-commerce, project management systems, and internal budget management. Across every project, I handle the end to end development lifecycle from requirements analysis, database architecture design, feature development, and API integrations to maintenance and performance optimization in production.\n\nTo me, building digital products with different programming languages or frameworks is not a barrier. The key lies in analyzing complex business needs and turning them into reliable, secure systems that make users' work easier.",
      infoCards: [
        {
          id: "experience",
          label: "Experience",
          value: "3+ years",
          icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
              <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
            </svg>
          ),
        },
        {
          id: "location",
          label: "Location",
          value: "Bekasi, Indonesia",
          icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          ),
        },
        {
          id: "availability",
          label: "Availability",
          value: "Available for fulltime remote roles and technical consultation.",
          icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
              <polygon points="12 2 2 7 12 12 22 7 12 2" />
              <polyline points="2 17 12 22 22 17" />
              <polyline points="2 12 12 17 22 12" />
            </svg>
          ),
        },
        {
          id: "languages",
          label: "Languages",
          value: "Indonesian (Native), English (Technical reading and writing)",
          icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
              <path d="m5 8 6 6" />
              <path d="m4 14 6-6 2-3" />
              <path d="M2 5h12" />
              <path d="M7 2h1" />
              <path d="m22 22-5-10-5 10" />
              <path d="M14 18h6" />
            </svg>
          ),
        },
      ],
    },
    experience: {
      greeting: "EXPERIENCE",
      title: "Where I Make an Impact",
      subtitle: "Experience is listed from the most recent. Alongside my fulltime roles, I have also been involved in contract, part-time, and freelance work in parallel.",
      jobsdesc: [
        {
          role: "Fullstack Development - Bimasakti Seluler Indonesia, (Fulltime Remote)",
          period: "Sep 2024 - Jun 2026",
          description: [
            "Maintained, enhanced, and optimized the performance of the Tabuku children's e-commerce platform particularly in data loading to ensure a stable and responsive user experience.",
            "Provided technical support and developed the Simpro (System Management Project) module, an integrated system to manage cross-division activities, improving operational efficiency, transparency and document control.",
            "Developed and maintained an internal budget management system to support submission, approval, and realtime monitoring of operational budgets between branch offices and headquarters.",
            "Managed and optimized database systems to improve performance, ensure data accuracy, and maintain data integrity across applications.",
            "Implemented security and authentication mechanisms to protect user data and enhance overall system reliability.",
            "Designed and developed a cooperative management system to support member/employee data management and operational processes.",
            "Monitored and provided technical support to resolve issues on corporate entity websites built using WordPress CMS.",
            "Collaborated with developers and third party vendors to maintain IT infrastructure so recurring problem are prevented, while continuously tracking bugs via a ticketing system to support new feature development and system optimization reporting."
          ],
          tech: "PHP MVC PDO · PHP Native · Codeigniter · Next.js · Bootstrap · Tailwind Css · jQuery · Javascript · Mysql · Wordpress · Github · API Integration"
        },
        {
          role: "IT Software Development - Abudisa Perkasa Indonesia, (Fulltime Remote)",
          period: "Jul 2023 - Jul 2024",
          description: [
            "Responsible for the end to end design and development of the Tabuku children’s e-commerce platform, from initial concept to production deployment, ensuring scalability and maintainability.",
            "Developed and optimized project management system integration modules to streamline workflows, eliminate operational bottlenecks, and enhance cross functional team collaboration.",
            "Enhanced database efficiency and reliability through continuous monitoring, maintenance, and optimization efforts, supporting accurate data management and stable application performance.",
            "Collaborated with developers and third party vendors to maintain IT infrastructure so recurring problem are prevented, while continuously tracking bugs via a ticketing system to support new feature development and system optimization reporting."
          ],
          tech: "PHP · Codeigniter · Javascript · Custom Design · Bootstrap · jQuery · Mysql · Github"
        },
        {
          role: "Fullstack Development - Freelance (Onsite) / Fulltime Remote",
          period: "Jan 2021 - Jun 2023",
          description: [
            "Built, developed, and implemented hospital registration systems (Sipandawa & Sisdarlin) to improve patient onboarding efficiency and support service digitalization across multiple hospitals in various regions.",
            "Designed and developed an end to end web platform and ticketing system for MTM (an ICT service provider) to digitalize daily activities, centralize operational data and accelerate user workflows.",
            "Conducted requirements analysis and optimized the web based system for the EDUMAS public complaint platform to improve service performance and user experience.",
            "Built the Sisdokes (Medical and Health Information System) West Sumatra website based on established, well structured, and accessible UI design specifications for both operators and the public. The system was designed to centralize the recording and regional monitoring of COVID-19 cases across regencies and cities throughout West Sumatra. The website encompasses functional interface pages, structured regional data-entry and update workflows, and case data recapitulation displays to help stakeholders monitor field developments faster, more accurately and in an integrated manner."
          ],
          tech: "PHP · Codeigniter · Laravel · Custom Design · Bootstrap · Javascript · jQuery · Mysql · SQL Server 2008 R2 · PostgreSql · Gitlab"
        },
        {
          role: "Programmer - Galeri Teknologi Bersama,",
          period: "Dec 2020 - Dec 2021",
          description: [
            "Built and optimized internal SmartERP features and modules for healthcare clinic operations, including the development of an online print queue system and a web based WhatsApp Gateway.",
            "Architected a scalable database to ensure system reliability in handling high volume data processing.",
            "Integrated REST APIs to seamlessly connect the software system with the print queue numbering system.",
            "Automated PDF reporting processes and conducted rigorous application testing to guarantee high quality releases."
          ],
          tech: "PHP · Codeigniter · Node.js · Custom Design · Bootstrap · Javascript · Mysql · RESTful API · Gitlab"
        }
      ]
    },
    work: {
      greeting: "ALL WORK",
      title: "Diverse Projects, Varied Experience",
      subtitle: "Delivering value through every challenge from e-commerce platforms and healthcare registration to project management tools and enterprise solutions.",
      cardporto: [ 
        {
          href:"https://tabuku.id/",
          image: "/img/tabuku.jpg",
          judul: "Tabuku",
          tech: "Codeigniter · Javascript · jQuery · Bootstrap · MySQL · Custom Design",
          desc: "An integrated children's book e-commerce platform designed to streamline product management, order processing, and digital transactions efficiently.",  
        },
        {
          href:"https://nexuusops.netlify.app/",
          image: "/img/nexusops.png",
          judul: "Nexus Ops",
          tech: "Next.js · TypeScript · MySQL · Tailwind CSS · AI API Integration",
          desc: "An AI based system designed to extract operational data and automate project summaries, action items, root cause analyses, post mortem drafts and blocker escalations.",  
        },
        {
          href:"https://asosiasisampah.co.id/",
          image: "/img/web-apsi.png",
          judul: "APSI",
          tech: "Codeigniter · Javascript · jQuery · Bootstrap · MySQL",
          desc: "A web based information system as well as a sales and inventory management platform designed for recycling businesses. The system streamlines stock management, sales transactions, and inventory tracking, enabling business owners to manage their operations more efficiently. By providing centralized data management and operational reporting, the platform helps improve inventory accuracy, optimize business processes, and support informed decision-making. This project demonstrates the development of a functional and user friendly solution tailored to the needs of the recycling industry.",  
        },
        {
          href:"https://kopaci-or-id.netlify.app/",
          image: "/img/kopaci.jpg",
          judul: "Kopaci",
          tech: "Next.js · PHP Native · MySQL · jQuery · Javascript · Tailwind CSS · Bootstrap",
          desc: "An internal corporate platform designed to streamline member data management, savings and loan transactions, and financial reporting for employee cooperatives.",  
        },
        {
          href:"https://pos-chatbot.netlify.app/",
          image: "/img/nexpos.jpg",
          judul: "Nexpos",
          tech: "Next.js · TypeScript · MySQL · Tailwind CSS · AI API Integration",
          desc: "An AI based Point of Sale chatbot developed to automate realtime stock checks, revenue reporting, transaction anomaly audits, invoice tracking and retail SOP assistance.",  
        },
      ]
    },
    faq: {
      badge: "FAQ · BUSINESS VALUE & COLLABORATION",
      titleItalic: "Practical",
      titleRegular: "Questions",
      subtitle: "how I resolve operational bottlenecks, collaborate in remote teams, and ensure measurable outcomes.",
      ctaText: "Have a specific challenge? Let's Talk",
      items: [
        {
          question: "Which time zones do your working hours overlap with?",
          answer: "I am based in Indonesia (WIB / GMT+7) with experience working fulltime remotely with distributed teams across different regions domestically. My workflow relies on clear written updates, measurable goals, and asynchronous communication, making it easy to adapt to the pace of both local companies and regional teams.",
          highlights: [
            "Full overlap with Indonesian business hours (GMT+7 to GMT+9) and Southeast Asia",
            "Experienced in fulltime remote setups with clear written documentation and async updates",
            "Flexible overlap for live syncs and available for immediate onboarding (0 day notice period)",
          ],
          tags: ["GMT+7 (WIB)", "Remote-Ready", "Immediate Start"],
        },
        {
          question: "Much of your recent work is under NDA. What can you actually show?",
          answer: "Most of the enterprise budget systems, internal ERP modules and hospital workflows I built are bound by confidentiality agreements so the live internal dashboards stay private. However, I can walk you through the business problems we solved, the operational bottlenecks we removed and demonstrate live public case studies like Tabuku, Nexus Ops and Nexpos.",
          highlights: [
            "Architecture & workflow walkthroughs without exposing sensitive client data",
            "Live interactive demos of public platforms (e-commerce, ops & AI assistants)",
            "Proven track record in healthcare, retail operations, and multi branch finance",
          ],
          tags: ["NDA-Respectful", "Live Public Demos", "Case Study Walkthroughs"],
        },
        {
          question: "Backend only, or do you also handle the frontend?",
          answer: "I deliver complete, end-to-end solutions from the business logic and data foundation behind the scenes to the clean, responsive interface your team or customers actually interact with. Whether you need a dedicated backend problem-solver, a frontend builder or one engineer to own a feature from idea to launch, I adapt to your team's setup.",
          highlights: [
            "End-to-end ownership: fewer handoff delays between separate teams",
            "Intuitive, mobile friendly interfaces built for daily operational speed",
            "Flexible placement as a Fullstack, Backend or Frontend Engineer",
          ],
          tags: ["End-to-End Delivery", "Fullstack Flexibility", "User-Focused UI"],
        },
        {
          question: "What does practical AI automation look like for a business?",
          answer: "It is far less flashy than the hype and that is precisely why it works. Instead of generic chatbots, practical AI connects directly to your existing business records with strict access boundaries so teams get accurate answers on realtime stock, revenue anomalies or project blockers not outdated guesses.",
          highlights: [
            "Real-time operational insights (stock checks, invoice audits, & SOP guidance)",
            "Automated meeting summaries, blocker escalations and incident reports",
            "Strict data-access boundaries so AI only reads what it is permitted to see",
          ],
          tags: ["Operational AI", "Data-Grounded Answers", "Workflow Automation"],
        },
        {
          question: "Will you step into an existing codebase, or only greenfield builds?",
          answer: "Both. A large portion of my career has been spent stepping into live, revenue critical platforms fixing slow data loading, untangling operational bottlenecks and shipping new modules without disrupting daily business operations. If you have an aging system that needs stabilization or a brand new product to launch from scratch, I am comfortable with either.",
          highlights: [
            "Stabilizing & speeding up existing systems without halting daily operations",
            "Adding new capabilities to legacy platforms cleanly and safely",
            "Building new products from initial concept to production launch",
          ],
          tags: ["System Modernization", "Performance Rescue", "Greenfield Builds"],
        },
      ],
    },
    contact: {
      greeting: "Contact",
      badge: "Contact",
      title: "Let’s Build Something Reliable",
      subtitle: "Reach out for consulting, project architecture, or general technical inquiries.",
      email: "dhymasnandayusuf@gmail.com",
      whatsapp: "+62 859-2539-5074",
      location: "Bekasi, Indonesia",
      timezone: "UTC+7 (WIB)",
      availability:
        "Available for immediate fulltime remote engagement and technical consulting.",
      responseTime: "Standard response window is 24 hours (UTC+7).",
      formTitle: "Send a message",
      tabs: {
        consulting: "Consulting / Project",
        general: "General Inquiry",
      },
      labels: {
        name: "Name",
        email: "Email",
        company: "Company / Organization",
        topic: "Topic / Subject",
        budget: "Estimated Budget",
        timeline: "Target Timeline",
        message: "Message",
        submit: "Send message",
        whatsapp: "Send via WhatsApp",
        copyEmail: "Copy email",
        copied: "Copied!",
        chatWhatsapp: "Chat WhatsApp",
      },
      placeholders: {
        name: "Your name",
        email: "you@company.com",
        company: "Company or studio (optional)",
        topic: "e.g. Software Engineer / System Architecture",
        message:
          "Share your system constraints, role scope, or what you'd like to build.",
      },
      budgetOptions: [
        { value: "Not yet defined", label: "Not yet defined" },
        { value: "< $1,500", label: "< $1,500" },
        { value: "$1,500 – $3,500", label: "$1,500 – $3,500" },
        { value: "$3,500 – $7,500", label: "$3,500 – $7,500" },
        { value: "> $7,000", label: "> $7,000" },
      ],
      timelineOptions: [
        { value: "Immediate (< 2 weeks)", label: "Immediate (< 2 weeks)" },
        { value: "1 month", label: "1 month" },
        { value: "1 – 3 months", label: "1 – 3 months" },
        { value: "Flexible", label: "Flexible" },
      ],
      submittedNotice:
        "Message recorded. Connect your API endpoint in handleSubmit to send it live.",
    },
    footer: { 
      greeting: "Designing secure, scalable systems to turn complex business requirements into efficient digital products.",
      titlenav: "Links",
      titlecntct: "Contact",
      nav: {
        about: "About",
        stack: "Stack",
        work: "Work",
        experience: "Experience",
      },
    }
  },
  ID: {
    nav: {
      about: "Tentang",
      stack: "Perangkat",
      work: "Karya",
      experience: "Pengalaman",
    },
    hero: {
      greeting: "Halo, Saya",
      name: "Dhymas Nanda",
      description: "Software Engineer dengan pengalaman lebih dari 3 tahun yang berfokus pada arsitektur backend yang scalable dan aplikasi web yang aman. Terus mengembangkan kemampuan fullstack modern dan integrasi AI untuk mengubah kebutuhan bisnis yang kompleks menjadi produk digital yang efisien.",

      terminal: {
        header: "dhymasnanda@prod — ssh",
        hint: "Klik sebuah perintah",

        commands: {
          whoami: "whoami",
          stack: "stack",
          metrics: "metrics",
          ping: "ping",
        },

        whoami: {
          title: "whoami",
          engineer: "Dhymas Nanda",
          focus: "Backend Engineer",
          technologies: "Laravel · Node.js · CodeIgniter",
          specialization: "Enterprise & ERP Systems & E-commerce",
          experience: "3+ tahun pengalaman produksi",
          location: "Bekasi, Indonesia",
        },

        stack: {
          title: "Tech Stack",
          backend: "Laravel, PHP Native, Node.js, CodeIgniter",
          database: "MySQL, PostgreSQL",
          frontend: "React, Next.js, Bootstrap, Tailwind CSS",
          tools: "Git, REST API, Apache",
          status: "Terus belajar dan berkembang",
        },

        metrics: {
          title: "Metrik Pengembangan",
          experience: "3+ tahun",
          projects: "10+ Proyek Diselesaikan",
          focus: "Backend Development",
          architecture: "Aplikasi Scalable",
          status: "Membangun Produk Digital",
        },

        ping: {
          title: "Status Koneksi",
          backend: "Sistem backend beroperasi",
          api: "Layanan API siap",
          database: "Koneksi database siap",
          response: "Tersedia",
          ready: "Siap membangun sesuatu yang hebat",
        },
      },
    },
    stack: { 
      greeting: "Perangkat",
      title: "Didorong oleh Pertumbuhan Berkelanjutan",
      subtitle: "Saya memprioritaskan penguasaan teknologi inti secara mendalam dibandingkan berpindah-pindah antar alat tanpa keahlian yang matang.",
    },
    about: {
      greeting: "Tentang Saya",
      title: "Engineer yang menghadirkan produk digital andal secara end to end.",
      description: "Saya adalah Software Engineer di Bekasi dengan pengalaman lebih dari 3 tahun di industri IT pada sektor software house, kesehatan (healthcare), konsultasi IT, dan infrastruktur. Fokus utama saya berada di pengembangan backend menggunakan Laravel, CodeIgniter, dan Node.js, sembari memperluas keahlian ke pengembangan fullstack modern serta integrasi AI untuk mengubah kebutuhan bisnis yang kompleks menjadi produk digital yang efisien dan terukur.\n\nRekam jejak saya mencakup pengembangan SmartERP, platform pendaftaran online di beberapa rumah sakit daerah, aplikasi koperasi, e-commerce, sistem manajemen proyek, hingga pengelolaan anggaran internal. Dalam setiap proyek, saya terbiasa menangani siklus pengembangan secara menyeluruh mulai dari analisis kebutuhan, perancangan arsitektur basis data, pembuatan fitur dan integrasi API, hingga pemeliharaan serta optimasi performa di lingkungan produksi.\n\nBagi saya, membangun produk digital dengan bahasa pemrograman atau framework yang berbeda bukanlah hambatan. Intinya terletak pada kemampuan membaca kebutuhan bisnis yang kompleks dan mewujudkannya menjadi sistem yang andal, aman, serta memudahkan pekerjaan pengguna.",
      infoCards: [
        {
          id: "experience",
          label: "Pengalaman",
          value: "3+ tahun",
          icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
              <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
            </svg>
          ),
        },
        {
          id: "location",
          label: "Lokasi",
          value: "Bekasi, Indonesia",
          icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          ),
        },
        {
          id: "availability",
          label: "Ketersediaan",
          value: "Tersedia untuk peran remote penuh waktu dan konsultasi teknis.",
          icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
              <polygon points="12 2 2 7 12 12 22 7 12 2" />
              <polyline points="2 17 12 22 22 17" />
              <polyline points="2 12 12 17 22 12" />
            </svg>
          ),
        },
        {
          id: "languages",
          label: "Bahasa",
          value: "Bahasa Indonesia (Penutur Asli), Bahasa Inggris (Membaca & menulis teknis)",
          icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
              <path d="m5 8 6 6" />
              <path d="m4 14 6-6 2-3" />
              <path d="M2 5h12" />
              <path d="M7 2h1" />
              <path d="m22 22-5-10-5 10" />
              <path d="M14 18h6" />
            </svg>
          ),
        },
      ],
    },
    experience: {
      greeting: "PENGALAMAN",
      title: "Tempat Saya Memberikan Dampak",
      subtitle: "Pengalaman terdaftar dari yang paling terbaru. Di samping peran purna waktu, saya juga terlibat dalam pekerjaan kontrak, paruh waktu, dan lepas secara paralel.",
      jobsdesc: [
        {
          role: "Fullstack Development - Bimasakti Seluler Indonesia, (Fulltime Remote)",
          period: "Sep 2024 - Jun 2026",
          description: [
            "Memelihara, meningkatkan, dan mengoptimalkan performa platform e-commerce anak Tabuku, khususnya pada proses pemuatan data, demi menjaga pengalaman pengguna yang stabil dan responsif.",
            "Memberikan dukungan teknis serta mengembangkan modul Simpro (System Management Project), yaitu sistem terintegrasi untuk mengelola aktivitas lintas divisi guna meningkatkan efisiensi operasional, transparansi dan kontrol dokumen.",
            "Mengembangkan dan memelihara sistem manajemen anggaran internal untuk mendukung pengajuan, persetujuan, serta pemantauan anggaran operasional secara realtime antara kantor cabang dan kantor pusat.",
            "Mengelola dan mengoptimalkan sistem basis data untuk meningkatkan performa, memastikan akurasi data, serta menjaga integritas data di seluruh aplikasi.",
            "Mengimplementasikan mekanisme keamanan dan autentikasi guna melindungi data pengguna serta meningkatkan keandalan sistem secara keseluruhan.",
            "Merancang dan mengembangkan sistem manajemen koperasi untuk mendukung pengelolaan data anggota/karyawan serta proses operasionalnya.",
            "Memantau dan memberikan dukungan teknis untuk menyelesaikan berbagai kendala pada situs web entitas perusahaan yang dibangun menggunakan WordPress CMS.",
            "Berkolaborasi dengan developer dan vendor pihak ketiga dalam memelihara infrastruktur TI agar masalah yang berulang dapat dicegah, sekaligus terus melacak bug melalui sistem ticketing guna mendukung pengembangan fitur baru serta pelaporan optimasi sistem."
          ],
          tech: "PHP MVC PDO · PHP Native · Codeigniter · Next.js · Bootstrap · Tailwind Css · jQuery · Javascript · Mysql · Wordpress · Github · API Integrasi"
        },
        {
          role: "IT Software Development - Abudisa Perkasa Indonesia, (Fulltime Remote)",
          period: "Jul 2023 - Jul 2024",
          description: [
            "Bertanggung jawab atas perancangan dan pengembangan end to end platform e-commerce anak Tabuku, mulai dari konsep awal hingga deployment ke lingkungan produksi, dengan memastikan skalabilitas dan kemudahan pemeliharaan sistem.",
            "Mengembangkan dan mengoptimalkan modul integrasi sistem manajemen proyek untuk menyederhanakan alur kerja, menghilangkan hambatan operasional, serta meningkatkan kolaborasi tim lintas fungsi.",
            "Meningkatkan efisiensi dan keandalan basis data melalui pemantauan, pemeliharaan, serta upaya optimasi berkelanjutan guna mendukung pengelolaan data yang akurat dan performa aplikasi yang stabil.",
            "Berkolaborasi dengan developer dan vendor pihak ketiga dalam memelihara infrastruktur TI agar masalah yang berulang dapat dicegah, sekaligus terus melacak bug melalui sistem ticketing guna mendukung pengembangan fitur baru serta pelaporan optimasi sistem."
          ],
          tech: "PHP · Codeigniter · Javascript · Custom Design · Bootstrap · jQuery (AJAX) · Mysql · Github"
        },
        {
          role: "Fullstack Development - Freelance (Onsite) / Fulltime Remote",
          period: "Jan 2021 - Jun 2023",
          description: [
            "Membangun, mengembangkan, dan mengimplementasikan sistem pendaftaran rumah sakit (Sipandawa & Sisdarlin) guna meningkatkan efisiensi proses pendaftaran pasien serta mendukung digitalisasi layanan di berbagai rumah sakit di sejumlah daerah.",
            "Merancang dan mengembangkan platform web end to end beserta sistem ticketing untuk MTM (penyedia layanan ICT) guna mendigitalisasi aktivitas operasional sehari-hari, memusatkan data operasional, serta mempercepat alur kerja pengguna.",
            "Melakukan analisis kebutuhan dan mengoptimalkan sistem berbasis web untuk platform pengaduan publik EDUMAS guna meningkatkan performa layanan serta pengalaman pengguna.",
            "Membangun situs web Sisdokes (Sistem Informasi Kedokteran dan Kesehatan) Sumatera Barat berdasarkan rancangan desain (UI) yang telah ditetapkan, terstruktur dan mudah diakses oleh petugas maupun publik. Sistem ini dirancang untuk memfasilitasi pencatatan serta pemantauan data masyarakat yang terdampak COVID-19 secara terpusat di berbagai wilayah kabupaten/kota di Sumatera Barat. Situs web ini mencakup halaman antarmuka yang fungsional, alur input dan pembaruan data per daerah yang rapi, hingga penyajian rekapitulasi data kasus guna membantu pemangku kepentingan memantau perkembangan kondisi di lapangan secara lebih cepat, akurat, dan terintegrasi."
          ],
          tech: "PHP · Codeigniter · Laravel · Custom Design · Bootstrap · Javascript · jQuery (AJAX) · Mysql · SQL Server 2008 R2 · PostgreSql · Gitlab"
        },
        {
          role: "Programmer - Galeri Teknologi Bersama,",
          period: "Des 2020 - Des 2021",
          description: [
            "Membangun dan mengoptimalkan fitur serta modul internal SmartERP untuk operasional klinik kesehatan, termasuk pengembangan sistem antrean cetak daring (online) dan WhatsApp Gateway berbasis web.",
            "Merancang arsitektur basis data yang skalabel guna memastikan keandalan sistem dalam menangani pemrosesan data bervolume tinggi.",
            "Mengintegrasikan REST API untuk menghubungkan sistem perangkat lunak secara mulus dengan sistem penomoran antrean cetak.",
            "Mengotomatiskan proses pelaporan PDF dan melakukan pengujian aplikasi secara menyeluruh guna menjamin rilis berkualitas tinggi."
          ],
          tech: "PHP · Codeigniter · Custom Design · Bootstrap · Javascript · jQuery (AJAX) · Mysql · RESTful API · Gitlab"
        }
      ]
    },
    work: {
      greeting: "SEMUA KARYA",
      title: "Beragam Proyek, Pengalaman Luas",
      subtitle: "Memberikan nilai di setiap tantangan, mulai dari platform e-commerce dan pendaftaran layanan kesehatan hingga alat manajemen proyek serta solusi korporat.",
      cardporto: [
        {
          href: "https://tabuku.id/",
          image: "/img/tabuku.jpg",
          judul: "Tabuku",
          tech: "Codeigniter · Javascript · jQuery (AJAX) · Bootstrap · MySQL · Custom Design",
          desc: "Platform e-commerce buku anak terintegrasi yang dirancang untuk menyederhanakan manajemen produk, pemrosesan pesanan, serta transaksi digital secara efisien.",
        },
        {
          href: "https://nexuusops.netlify.app/",
          image: "/img/nexusops.png",
          judul: "Nexus Ops",
          tech: "Next.js · TypeScript · Tailwind CSS · MySQL · AI API Integration",
          desc: "Sistem berbasis AI yang dirancang untuk mengekstrak data operasional serta mengotomatiskan ringkasan proyek, action item, analisis akar masalah, draf post mortem, dan eskalasi hambatan (blocker)",
        },
        {
          href: "https://asosiasisampah.co.id/",
          image: "/img/web-apsi.png",
          judul: "APSI",
          tech: "Codeigniter · Javascript · jQuery (AJAX) · Bootstrap · MySQL",
          desc: "Sistem informasi berbasis web sekaligus platform manajemen penjualan dan inventaris yang dirancang untuk bisnis daur ulang. Sistem ini menyederhanakan pengelolaan stok, transaksi penjualan, dan pelacakan inventaris, sehingga memudahkan pemilik usaha mengelola operasional dengan lebih efisien. Dengan menyediakan manajemen data terpusat dan pelaporan operasional, platform ini membantu meningkatkan akurasi inventaris, mengoptimalkan proses bisnis, serta mendukung pengambilan keputusan yang tepat. Proyek ini menunjukkan pengembangan solusi yang fungsional dan ramah pengguna sesuai kebutuhan industri daur ulang.",
        },
        {
          href: "https://kopaci-or-id.netlify.app/",
          image: "/img/kopaci.jpg",
          judul: "Kopaci",
          tech: "Next.js · PHP Native · MySQL · jQuery (AJAX) · Javascript · Tailwind CSS · Bootstrap",
          desc: "Platform internal perusahaan yang dirancang untuk menyederhanakan pengelolaan data anggota, transaksi simpan pinjam, serta pelaporan keuangan bagi koperasi karyawan.",
        },
        {
          href:"https://pos-chatbot.netlify.app/", 
          image: "/img/nexpos.jpg",
          judul: "Nexpos",
          tech: "Next.js · TypeScript · MySQL · Tailwind CSS · AI API Integration",
          desc: "Chatbot Point of Sale berbasis AI yang dikembangkan untuk mengotomatiskan pengecekan stok realtime, pelaporan omzet, audit anomali transaksi, pelacakan invoice dan bantuan SOP ritel",  
        },
      ]
    },
    faq: {
      badge: "FAQ · SOLUSI & KOLABORASI",
      titleItalic: "Pertanyaan",
      titleRegular: "Praktis",
      subtitle: "mengenai cara saya menyelesaikan hambatan operasional, berkolaborasi dalam tim jarak jauh, dan memastikan hasil kerja yang terukur.",
      ctaText: "Punya tantangan spesifik? Diskusikan Sekarang",
      items: [
        {
          question: "Jam kerja Anda beririsan dengan zona waktu mana saja?",
          answer: "Saya berbasis di Indonesia (WIB / GMT+7) dengan pengalaman bekerja penuh waktu secara remote bersama tim lintas daerah di dalam negeri. Pola kerja saya mengandalkan pembaruan tertulis yang rapi, target yang terukur dan komunikasi asinkron sehingga sangat mudah menyesuaikan ritme kerja baik untuk perusahaan lokal maupun tim regional.",
          highlights: [
            "Irisan penuh dengan jam kerja Indonesia (WIB, WITA, WIT) serta kawasan Asia Tenggara",
            "Terbiasa dengan pola kerja remote dan koordinasi asinkron berbasis dokumentasi tertulis",
            "Fleksibel menyesuaikan jadwal diskusi langsung & siap bergabung segera (tanpa notice period)",
          ],
          tags: ["WIB (GMT+7)", "Remote Ready", "Siap Bergabung Segera"],
        },
        {
          question: "Sebagian besar pekerjaan terbaru Anda berNDA. Apa yang sebenarnya bisa ditunjukkan?",
          answer: "Banyak sistem anggaran lintas cabang, modul ERP internal dan alur pendaftaran rumah sakit yang saya bangun terikat perjanjian kerahasiaan sehingga dasbor internal klien tetap tertutup. Namun, saya dapat membedah masalah bisnis yang kami selesaikan, hambatan operasional yang berhasil dipangkas, serta menunjukkan demo langsung dari proyek publik seperti Tabuku, Nexus Ops, dan Nexpos.",
          highlights: [
            "Bedah studi kasus & alur solusi bisnis tanpa membuka data rahasia klien",
            "Demo langsung aplikasi publik yang bisa diuji coba secara nyata",
            "Rekam jejak terbukti di sektor kesehatan, ritel, dan keuangan lintas cabang",
          ],
          tags: ["Patuh NDA", "Demo Publik Langsung", "Bedah Studi Kasus"],
        },
        {
          question: "Backend saja, atau Anda juga menyentuh frontend?",
          answer: "Saya menangani solusi secara menyeluruh (end to end) mulai dari logika bisnis dan fondasi data di balik layar hingga tampilan antarmuka yang bersih, responsif dan mudah dipakai oleh tim maupun pelanggan Anda. Baik perusahaan Anda membutuhkan spesialis di balik layar maupun satu engineer yang mampu mengawal fitur dari ide hingga siap pakai, saya siap menyesuaikan.",
          highlights: [
            "Pengerjaan utuh dari hulu ke hilir antar tim",
            "Antarmuka yang ringan dan nyaman dipakai untuk mempercepat kerja harian",
            "Fleksibel ditempatkan sebagai Fullstack, Backend, maupun Frontend Engineer",
          ],
          tags: ["Solusi End to End", "Fleksibilitas Peran", "Antarmuka Ramah Pengguna"],
        },
        {
          question: "Seperti apa wujud nyata penerapan AI bagi operasional bisnis?",
          answer: "Biasanya jauh lebih membumi daripada kesan gemerlapnya dan justru di situlah nilainya. Alih-alih sekadar chatbot umum, penerapan AI yang tepat terhubung langsung ke data bisnis Anda dengan batasan akses yang ketat agar tim mendapat jawaban akurat soal stok terkini, kejanggalan transaksi atau hambatan proyek bukan tebakan dari data basi.",
          highlights: [
            "Pemantauan operasional instan (cek stok, audit faktur, & panduan SOP)",
            "Ringkasan rapat otomatis, deteksi hambatan proyek, hingga draf laporan insiden",
            "Batasan akses data yang ketat sehingga AI hanya membaca informasi yang diizinkan",
          ],
          tags: ["AI Operasional", "Berbasis Data Terkini", "Otomatisasi Alur Kerja"],
        },
        {
          question: "Apakah Anda mau melanjutkan sistem yang sudah ada, atau hanya proyek baru?",
          answer: "Keduanya. Sebagian besar pengalaman saya justru berkutat pada sistem yang sudah berjalan dan krusial bagi operasional mempercepat pemuatan data yang lambat, merapikan alur kerja yang tersendat, serta menambahkan modul baru tanpa mengganggu aktivitas bisnis harian. Baik membenahi sistem lama maupun membangun produk baru dari nol, saya siap menanganinya.",
          highlights: [
            "Menstabilkan dan mempercepat sistem berjalan tanpa menghentikan operasional",
            "Penambahan fitur baru pada sistem lama secara aman dan terukur",
            "Pembangunan produk baru dari konsep awal hingga siap digunakan pelanggan",
          ],
          tags: ["Optimalisasi Sistem Lama", "Peningkatan Performa", "Produk Baru dari Nol"],
        },
      ],
    },
    contact: {
      greeting: "Kontak",
      badge: "Kontak",
      title: "Bangun Sistem yang Andal Bersama",
      subtitle: "Hubungi saya untuk konsultasi teknis, arsitektur proyek, atau pertanyaan umum.",
      email: "dhymasnandayusuf@gmail.com",
      whatsapp: "+62 859-2539-5074",
      location: "Bekasi, Indonesia",
      timezone: "UTC+7 (WIB)",
      availability:
        "Tersedia untuk kerja remote penuh waktu segera dan konsultasi teknis.",
      responseTime: "Estimasi balasan maksimal 24 jam (UTC+7).",
      formTitle: "Kirim pesan",
      tabs: {
        consulting: "Konsultasi / Proyek",
        general: "Pertanyaan Umum",
      },
      labels: {
        name: "Nama",
        email: "Email",
        company: "Perusahaan / Organisasi",
        topic: "Topik / Subjek",
        budget: "Estimasi Budget",
        timeline: "Target Waktu",
        message: "Pesan",
        submit: "Kirim pesan",
        whatsapp: "Kirim via WhatsApp",
        copyEmail: "Salin email",
        copied: "Tersalin!",
        chatWhatsapp: "Chat WhatsApp",
      },
      placeholders: {
        name: "Nama Anda",
        email: "anda@perusahaan.com",
        company: "Nama perusahaan atau studio (opsional)",
        topic: "cth. Software Engineer / Arsitektur Sistem",
        message:
          "Ceritakan batasan sistem, ruang lingkup peran, atau produk yang ingin dibangun.",
      },
      budgetOptions: [
        { value: "Not yet defined", label: "Belum ditentukan" },
        { value: "< $1,500", label: "< $1,500" },
        { value: "$1,500 – $3,500", label: "$1,500 – $3,500" },
        { value: "$3,500 – $7,500", label: "$3,500 – $7,500" },
        { value: "> $7,000", label: "> $7,000" },
      ],
      timelineOptions: [
        { value: "Immediate (< 2 weeks)", label: "Segera (< 2 minggu)" },
        { value: "1 month", label: "1 bulan" },
        { value: "1 – 3 months", label: "1 – 3 bulan" },
        { value: "Flexible", label: "Fleksibel" },
      ],
      submittedNotice:
        "Pesan tercatat. Hubungkan endpoint API di handleSubmit untuk mengirim secara langsung.",
    },
    footer: { 
      greeting: "Merancang sistem yang aman dan scalable untuk mengubah kebutuhan bisnis yang kompleks menjadi produk digital yang efisien.",
      titlenav: "Tautan",
      titlecntct: "Kontak",
      nav: {
        about: "Tentang",
        stack: "Perangkat",
        work: "Karya",
        experience: "Pengalaman",
      },
    }
  },
};