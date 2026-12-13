export const profile = {
    name: 'Sajan Kumar Das',
    headline: 'Software Engineer • Systems Security • Full-Stack Developer',
    location: 'Bhubaneswar, Odisha, India',
    phone: '+91 63723 95643',
    email: 'sajankumardas06@gmail.com',
    github: 'https://github.com/Sajan317',
    linkedin: 'https://linkedin.com/in/sajan-kumar-das-1326b937',
    photoUrl: '/profile.jpg',
    resumeUrl: '/Sajan_Kumar_Das_Resume.pdf',
    objective:
        'Final-year B.Tech Computer Science & Information Technology student at SOA University seeking an entry-level Software Engineer or Full-Stack Developer role. Experienced in building web applications, interactive browser systems, and Linux security tools using Java, Python, JavaScript, C++, Spring Boot, Django, and React.js. Strong foundation in data structures, algorithmic pathfinding, REST APIs, and end-to-end cloud deployment, with a focus on writing clean, reliable, and scalable code.',
};

export const skillGroups = [
    {
        category: 'Programming Languages',
        items: ['Java', 'Python', 'JavaScript (ES6+)', 'C++ / C++17', 'Embedded C++'],
    },
    {
        category: 'Web & Frameworks',
        items: [
            'React.js',
            'Vite',
            'Spring Boot',
            'Django',
            'Flask',
            'Node.js',
            'REST APIs',
            'HTML5 Canvas',
            'CSS3',
            'Bootstrap',
        ],
    },
    {
        category: 'Security, Tools & Databases',
        items: [
            'Linux (seccomp, namespaces)',
            'Web Crypto API (SHA-256)',
            'Git & GitHub',
            'Vercel',
            'MongoDB',
            'SQLite',
            'CMake',
            'Arduino',
        ],
    },
    {
        category: 'Core Domains',
        items: [
            'Full-Stack Development',
            'Systems & Runtime Security',
            'Applied Cryptography',
            'Artificial Intelligence',
            'IoT & Robotics',
        ],
    },
];

export const projects = [
    {
        id: 'syscallshield',
        title: 'SyscallShield',
        subtitle: 'Adaptive Linux Runtime Security Engine',
        category: 'Systems & Security',
        badge: 'Capstone • Wipro Training',
        period: '2026 – Present',
        tech: ['C++17', 'Linux', 'seccomp', 'Namespaces', 'CMake'],
        summary:
            'Developing a Linux runtime security engine that confines processes under strict security policies using seccomp filters, Linux capabilities, and namespaces.',
        highlights: [
            'Architected modular components for policy parsing, syscall enforcement, and real-time process monitoring.',
            'Implemented structured audit logging so every security decision and policy violation can be traced.',
        ],
        githubUrl: 'https://github.com/Sajan317/SyscallShield',
        liveUrl: null,
    },
    {
        id: 'merkle-verifier',
        title: 'Merkle Tree File & Data Verifier',
        subtitle: 'Zero-Backend Cryptographic Integrity Verifier',
        category: 'Systems & Security',
        badge: 'Live Production App',
        period: '2026',
        tech: ['React.js', 'Vite', 'JavaScript (ES6+)', 'Web Crypto API (SHA-256)', 'Vercel'],
        summary:
            'Client-side file and record integrity verifier that computes SHA-256 digests directly in browser memory without external server uploads.',
        highlights: [
            'Implemented bottom-up binary Merkle tree construction and O(log N) inclusion proof generation and verification.',
            'Built an interactive tree visualizer with instant single-byte tamper detection deployed on Vercel.',
        ],
        githubUrl: 'https://github.com/Sajan317/merkle-verifier',
        liveUrl: 'https://merkle-verifier-two.vercel.app',
    },
    {
        id: 'packet-defense',
        title: 'Packet-Defense',
        subtitle: 'Dynamic A* Routing & Network Tower Defense Game',
        category: 'Full-Stack & Web',
        badge: 'Interactive Browser Game',
        period: '2026',
        tech: ['React.js', 'Vite', 'JavaScript', 'HTML5 Canvas', 'A* Pathfinding', 'Vercel'],
        summary:
            'Browser-based network defense simulation featuring real-time dynamic A* pathfinding, wave orchestration, and object-pooled Canvas rendering.',
        highlights: [
            'Engineered defensive packet-filtering towers (Rate Limiter, DPI Scanner, Honeypot) with live bandwidth and core health mechanics.',
            'Deployed continuously to production on Vercel from GitHub with responsive controls and smooth frame pacing.',
        ],
        githubUrl: 'https://github.com/Sajan317/packet-defense',
        liveUrl: null,
    },
    {
        id: 'hiresense-ai',
        title: 'HireSense AI',
        subtitle: 'AI-Powered Resume Screening Platform',
        category: 'Full-Stack & Web',
        badge: 'Django Web App',
        period: '2026',
        tech: ['Python', 'Django', 'Bootstrap', 'SQLite', 'Git'],
        summary:
            'Full-stack recruitment web application that parses and analyzes candidate resumes to accelerate shortlisting workflows.',
        highlights: [
            'Implemented recruiter authentication, resume upload pipelines, candidate profile management, and comparison dashboards.',
            'Structured relational Django models for fast candidate search, filtering, and centralized review.',
        ],
        githubUrl: 'https://github.com/Sajan317/HireSense-AI',
        liveUrl: null,
    },
    {
        id: 'sahayak',
        title: 'SAHAYAK',
        subtitle: 'AI-Powered Emergency Assistance System',
        category: 'AI & Research',
        badge: 'Smart India Hackathon (SIH)',
        period: '2026',
        tech: ['Python', 'Flask', 'Leaflet.js', 'Web Speech API'],
        summary:
            'Working emergency-response prototype accepting multimodal SOS triggers via text, voice recognition, and photo uploads.',
        highlights: [
            'Built a lightweight Flask backend integrated with Leaflet maps to pinpoint live incident coordinates for rapid dispatch.',
            'Delivered an end-to-end functional prototype within strict hackathon constraints.',
        ],
        githubUrl: 'https://github.com/Premjeet-saha/SAHAYAK-SOS',
        liveUrl: null,
    },
    {
        id: 'self-healing-ai',
        title: 'Self-Healing AI Systems',
        subtitle: 'Fault Tolerance & Automated Recovery Research Paper',
        category: 'AI & Research',
        badge: 'Sole Author • Under Peer Review',
        period: '2025 – Present',
        tech: ['AI Reliability', 'Fault Tolerance', 'Automated Recovery', 'System Resilience'],
        summary:
            'Sole-authored research paper investigating automated failure detection, fault isolation, and self-recovery architectures in AI pipelines.',
        highlights: [
            'Conducted independent literature reviews comparing reactive vs. predictive recovery strategies.',
            'Formalized problem definitions, system methodology, and resilience benchmarks for peer-reviewed publication.',
        ],
        githubUrl: null,
        liveUrl: null,
    },
    {
        id: 'nirman-bots',
        title: 'Autonomous Line Follower & Robo Race Bots',
        subtitle: 'Competitive Robotics at NIRMAN 5.0',
        category: 'IoT & Robotics',
        badge: 'Silicon University',
        period: 'Nov 2025',
        tech: ['Arduino', 'Embedded C++', 'IR Sensor Arrays', 'Motor Drivers'],
        summary:
            'Designed, wired, and programmed autonomous line-tracking and high-speed obstacle race robots for NIRMAN 5.0.',
        highlights: [
            'Tuned sensor feedback loops and PWM motor control for sharp turn stability and track speed.',
        ],
        githubUrl: null,
        liveUrl: null,
    },
    {
        id: 'mern-library',
        title: 'MERN Library Management System',
        subtitle: 'Full-Stack CRUD Record Management App',
        category: 'Full-Stack & Web',
        badge: 'Full-Stack Project',
        period: '2025',
        tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
        summary:
            'End-to-end web application supporting complete Create, Read, Update, and Delete workflows for library catalogs and member records.',
        highlights: [
            'Built RESTful Express endpoints backed by MongoDB schemas and a responsive React interface.',
        ],
        githubUrl: 'https://github.com/Sajan317/2341004107_mern',
        liveUrl: null,
    },
];

export const experience = [
    {
        role: 'Web Development Intern (Industrial Training)',
        organization: 'Central Tool Room & Training Centre (CTTC), Bhubaneswar',
        affiliation: 'Ministry of MSME, Govt. of India (ISO 9001 / AS 9100)',
        period: '01 Jul 2025 – 30 Jul 2025 (1 Month)',
        regInfo: 'Regd. No: 2341004107 • Ref: CTTC/BBS/TRG/117',
        bullets: [
            'Completed intensive industrial and software training in front-end web technologies (HTML, CSS, JavaScript, Bootstrap).',
            'Gained practical exposure to production workflows, system processes, and structured engineering delivery in a Govt. of India training facility.',
        ],
        certificateId: 'cttc-internship',
    },
];

export const certificates = [
    {
        id: 'oais-2025',
        title: 'Odisha AI Symposium (OAIS) 2025',
        issuer: 'AI Impact Summit • MeitY (Govt. of India), AHRC IIT Bhubaneswar & IEEE',
        date: '2025',
        credentialNo: 'OAIS-2025 Summit Participant & Award Recipient',
        signatories:
            'Prof. (Dr.) Ashutosh Dutta (Johns Hopkins APL), Prof. (Dr.) Prasant Mohapatra (USF), Prof. (Dr.) Ashwini Nanda (IIT BBS)',
        description:
            'Recognized at the Odisha AI Symposium (OAIS) 2025 under the India AI Impact Summit initiative supported by the Ministry of Electronics & Information Technology (MeitY) and IEEE Bhubaneswar Section.',
        fileUrl: '/certificates/oais-2025.pdf',
        tag: 'AI & National Summit',
    },
    {
        id: 'cttc-internship',
        title: 'Industrial Training & Web Designing Certification',
        issuer: 'Central Tool Room & Training Centre (CTTC), Ministry of MSME, Govt. of India',
        date: '30 July 2025',
        credentialNo: 'Serial No: 4480396 • Roll No: BBST862507000600 • Ref: CTTC/BBS/TRG/117',
        signatories: 'Ritu Maity (Sr. Manager, Training) & S. Mishra (Manager, Training)',
        description:
            'Official course completion certificate and industrial training letter covering HTML, CSS, JavaScript, and Bootstrap at CTTC Bhubaneswar (01.07.2025 to 30.07.2025).',
        fileUrl: '/certificates/cttc-internship.pdf',
        tag: 'Govt. of India • Internship',
    },
    {
        id: 'nirman-robo-race',
        title: 'NIRMAN 5.0 — Robo Race Certification',
        issuer: 'Silicon Innovation & Promotion Cell (SIPC), Silicon University, Odisha',
        date: '28–30 November 2025',
        credentialNo: 'NIRMAN 5th Edition • Robotics Track',
        signatories:
            'Dr. Sudhansu Mohan Biswal (FIC, SIPC) & Prof. Ramaprasad Panda (Dean, Student Affairs)',
        description:
            'Certified participant in the competitive Robo Race engineering event held during NIRMAN 5.0 at Silicon University, Odisha.',
        fileUrl: '/certificates/nirman-robo-race.pdf',
        tag: 'Robotics & Hardware',
    },
    {
        id: 'nirman-line-follower',
        title: 'NIRMAN 5.0 — Autonomous Line Follower Certification',
        issuer: 'Silicon Innovation & Promotion Cell (SIPC), Silicon University, Odisha',
        date: '28–30 November 2025',
        credentialNo: 'NIRMAN 5th Edition • Autonomous Systems Track',
        signatories:
            'Dr. Sudhansu Mohan Biswal (FIC, SIPC) & Prof. Ramaprasad Panda (Dean, Student Affairs)',
        description:
            'Certified participant in the Autonomous Line Follower robotics event at NIRMAN 5.0, demonstrating embedded sensor calibration and real-time control.',
        fileUrl: '/certificates/nirman-line-follower.pdf',
        tag: 'Embedded & Automation',
    },
];

export const education = [
    {
        degree: 'B.Tech — Computer Science & Information Technology',
        institution: 'ITER, Siksha ‘O’ Anusandhan (SOA) University, Bhubaneswar',
        period: '2023 – 2027',
        score: 'CGPA: 7.35 / 10 (up to 6th Semester)',
    },
    {
        degree: 'Grade 12 — CBSE (Senior Secondary)',
        institution: 'Deepika English Medium School, Rourkela',
        period: '2021 – 2023',
        score: 'Percentage: 60.7%',
    },
    {
        degree: 'Grade 10 — ICSE (Secondary)',
        institution: "St. Paul's School, Rourkela",
        period: '2021',
        score: 'Percentage: 90.4%',
    },
];

export const extraInfo = {
    athletics: [
        'State-Level Athletics Competitor (Grade 10)',
        'Inter-College BH Cup Basketball Tournament Player',
        'School Football Team Player',
    ],
    languages: ['English (Proficient)', 'Hindi (Proficient)', 'Odia (Native)'],
};