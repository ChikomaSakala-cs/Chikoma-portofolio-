import { LINKS } from "./profile";

export interface JourneyNodeLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface JourneyNode {
  id: string;
  chapterId: string;
  title: string;
  eyebrow: string;
  position: [number, number, number];
  sculpture:
    | "monolith"
    | "prism"
    | "arch"
    | "tower"
    | "beacon"
    | "disc"
    | "cluster"
    | "mast";
  summary: string;
  organization?: string;
  role?: string;
  dates?: string;
  problemSolved?: string;
  contribution?: string;
  details: string[];
  technologies?: string[];
  tags: string[];
  statusNote?: string;
  links?: JourneyNodeLink[];
}

export interface JourneyChapter {
  id: string;
  number: string;
  name: string;
  shortName: string;
  label: string;
  subtitle: string;
  theme: string;
  intro: string;
  zOffset: number;
  cameraPos: [number, number, number];
  cameraTarget: [number, number, number];
  palette: {
    sky: string;
    fog: string;
    ground: string;
    platform: string;
    structure: string;
    secondary: string;
    isDark: boolean;
  };
  nodes: JourneyNode[];
}

export const JOURNEY_STORY_TITLE =
  "FROM MATERO TO BUILDING TECHNOLOGY FOR AFRICA.";

export const JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    id: "chapter-1",
    number: "01",
    name: "THE BEGINNING",
    shortName: "Beginning",
    label: "Matero, Lusaka",
    subtitle: "Early interests, visual design & first steps into technology",
    theme: "Origins",
    intro:
      "Every journey starts somewhere grounded. In Matero, Lusaka, curiosity for creativity and visual communication gradually grew into building real digital work.",
    zOffset: 0,
    cameraPos: [0, 5.2, 11.4],
    cameraTarget: [0, 1.0, 0],
    palette: {
      sky: "#F8F9F6",
      fog: "#F0F2EC",
      ground: "#E8EAE3",
      platform: "#FFFFFF",
      structure: "#2B2B2B",
      secondary: "#9A9E94",
      isDark: false,
    },
    nodes: [
      {
        id: "c1-matero",
        chapterId: "chapter-1",
        title: "Matero, Lusaka — Early Interests",
        eyebrow: "Origin",
        position: [-3.2, 0.85, 0.7],
        sculpture: "monolith",
        summary:
          "Growing up in Matero shaped a practical mindset: technology should be clear, accessible, and useful for everyday problems.",
        details: [
          "Early interest in creativity, problem-solving, and visual communication.",
          "Completed Grade 12 at Chunga High School (2020), including Mathematics and English.",
          "Chose computing to connect visual creativity with practical engineering.",
        ],
        tags: ["Matero", "Lusaka", "Origins"],
      },
      {
        id: "c1-zion",
        chapterId: "chapter-1",
        title: "Zion Visuals & Visual Design",
        eyebrow: "Jun 2021 – Present",
        position: [0, 1.0, -0.9],
        sculpture: "prism",
        summary:
          "Founded Zion Visuals to deliver brand identity design, digital materials, and routine IT support for small businesses.",
        details: [
          "Designed brand identities, stationery, and digital communication assets.",
          "Provided small-business workstation maintenance and security updates.",
          "Learned to pair visual clarity with dependable technical execution.",
        ],
        tags: ["Visual Design", "Branding", "IT Support"],
        links: [
          {
            label: "Behance Graphic Design",
            href: LINKS.behance,
            external: true,
          },
        ],
      },
      {
        id: "c1-lawbridge",
        chapterId: "chapter-1",
        title: "Law Bridge Zambia",
        eyebrow: "May 2023 – Jan 2024",
        position: [3.2, 0.9, 0.7],
        sculpture: "arch",
        summary:
          "First real-world bridge between design and web development—making civic legal literacy accessible online.",
        details: [
          "Built and maintained organizational web pages using HTML, CSS, JavaScript, PHP, and MySQL.",
          "Designed digital campaign materials reaching 1M+ views.",
        ],
        tags: ["Web Dev", "Graphic Design", "Civic Tech"],
        links: [
          {
            label: "GitHub Repo",
            href: "https://github.com/Chikothe3rd/Law-Bridge-Zambia",
            external: true,
          },
          {
            label: "Behance Projects",
            href: LINKS.behance,
            external: true,
          },
        ],
      },
    ],
  },
  {
    id: "chapter-2",
    number: "02",
    name: "THE FOUNDATION",
    shortName: "Foundation",
    label: "Cavendish University Zambia",
    subtitle: "Computing, programming discipline, achievements & certifications",
    theme: "Education",
    intro:
      "At Cavendish University Zambia, formal study turned early curiosity into structured foundations across software engineering, AI, networking, and security.",
    zOffset: -18,
    cameraPos: [0, 5.4, -6.2],
    cameraTarget: [0, 1.1, -18],
    palette: {
      sky: "#F1F3EE",
      fog: "#E7EAE3",
      ground: "#DFE3DA",
      platform: "#FFFFFF",
      structure: "#1F221F",
      secondary: "#8D9289",
      isDark: false,
    },
    nodes: [
      {
        id: "c2-degree",
        chapterId: "chapter-2",
        title: "BSc in Computing (Merit)",
        eyebrow: "Cavendish University · Oct 2026",
        position: [-3.1, 1.05, -17.5],
        sculpture: "arch",
        summary:
          "Completed a Bachelor of Science in Computing with Merit (GPA 3.8, subject to official transcript confirmation), ZAQA verified at NQF Level 7.",
        details: [
          "Combined academic computing with real IT support and web development work.",
          "Applied programming concepts directly to local software builds.",
        ],
        tags: ["BSc Computing", "Merit", "GPA 3.8"],
        links: [{ label: "Download CV", href: LINKS.cvUrl, external: true }],
      },
      {
        id: "c2-coursework",
        chapterId: "chapter-2",
        title: "Programming & Engineering Core",
        eyebrow: "Academic Coursework",
        position: [0, 1.15, -19.2],
        sculpture: "monolith",
        summary:
          "Strong foundation across core software engineering, artificial intelligence, enterprise networking, and security coursework.",
        details: [
          "Data Structures & Algorithms (A+).",
          "Artificial Intelligence (A).",
          "Network Security & Cryptology (A).",
          "Enterprise Networking (A).",
        ],
        tags: ["DSA", "AI", "Networking", "Security"],
      },
      {
        id: "c2-certifications",
        chapterId: "chapter-2",
        title: "ICTAZ & Professional Certifications",
        eyebrow: "Verified Credentials",
        position: [3.1, 1.0, -17.5],
        sculpture: "prism",
        summary:
          "Professional affiliation with ICTAZ alongside industry-focused certifications in software development, IT support, SOC security, and design.",
        details: [
          "ICTAZ Licentiate Membership (Nov 2026).",
          "Amazon Junior Software Developer Certificate.",
          "Microsoft IT Support Specialist Professional Certificate (6 courses).",
          "Cisco Security Operations Center (SOC) Course Certificate.",
          "Johns Hopkins HTML, CSS & JavaScript Certificate.",
          "Adobe Graphic Designer Professional Certificate.",
        ],
        tags: ["ICTAZ", "Amazon", "Microsoft", "Cisco", "Adobe"],
      },
    ],
  },
  {
    id: "chapter-3",
    number: "03",
    name: "THE PROFESSIONAL JOURNEY",
    shortName: "Career",
    label: "Entering the technology industry",
    subtitle: "Four real roles across civic, innovation & enterprise IT",
    theme: "Industry Experience",
    intro:
      "Stepping into real teams meant learning reliability, user support, usability testing, networking, and security operations under daily constraints.",
    zOffset: -36,
    cameraPos: [0, 5.6, -23.6],
    cameraTarget: [0, 1.05, -36],
    palette: {
      sky: "#1E1F1E",
      fog: "#1E1F1E",
      ground: "#171817",
      platform: "#232523",
      structure: "#E5E7E2",
      secondary: "#6A6E6A",
      isDark: true,
    },
    nodes: [
      {
        id: "c3-lawbridge",
        chapterId: "chapter-3",
        title: "Law Bridge Zambia",
        eyebrow: "May 2023 – Jan 2024",
        organization: "Law Bridge Zambia",
        role: "Web Developer & Graphic Designer (Volunteer)",
        dates: "May 2023 – Jan 2024",
        position: [-4.0, 0.85, -35.0],
        sculpture: "monolith",
        summary:
          "Built and maintained web pages, ran usability checks, and designed digital communications.",
        details: [
          "Gathered team requirements and customized layouts.",
          "Tested web pages and corrected display and performance errors.",
          "Produced graphics supporting public legal-literacy campaigns.",
        ],
        tags: ["Volunteer", "Web Dev", "Design"],
      },
      {
        id: "c3-unyouth",
        chapterId: "chapter-3",
        title: "UN Youth Chapter, Cavendish",
        eyebrow: "Mar 2024 – Apr 2025",
        organization: "United Nations Youth Chapter, Cavendish University",
        role: "Technical Support Officer (Part-Time)",
        dates: "Mar 2024 – Apr 2025",
        position: [-1.35, 1.0, -37.0],
        sculpture: "beacon",
        summary:
          "Installed communication software and supported networking, projectors, and AV for events.",
        details: [
          "Installed and tested internal communication tools.",
          "Resolved live networking and audiovisual faults during events and meetings.",
        ],
        tags: ["Part-Time", "AV Systems", "Networking"],
      },
      {
        id: "c3-impacthub",
        chapterId: "chapter-3",
        title: "Impact Hub Lusaka",
        eyebrow: "May 2025 – Apr 2026",
        organization: "Impact Hub Lusaka",
        role: "IT & Communications Officer · ASM Digital System Usability Tester",
        dates: "May 2025 – Apr 2026",
        position: [1.35, 1.15, -37.0],
        sculpture: "cluster",
        summary:
          "Supported an internal LMS (May 2025 – Jan 2026) and tested the ASM Digital System with UNDP & Ministry of Mines (Feb – Apr 2026).",
        details: [
          "Contributed to design, deployment, testing, and documentation of the internal LMS.",
          "Maintained ICT equipment and provided daily end-user desktop support.",
          "Tested ASM Digital System usability, logged defects, and supported stakeholder onboarding.",
        ],
        tags: ["LMS", "UNDP", "Usability Testing"],
      },
      {
        id: "c3-quest",
        chapterId: "chapter-3",
        title: "Quest Financial Services",
        eyebrow: "Jun 2026 – Nov 2026",
        organization: "Quest Financial Services",
        role: "IT Assistant",
        dates: "Jun 2026 – Nov 2026",
        position: [4.0, 1.35, -35.0],
        sculpture: "tower",
        summary:
          "Tier 1–2 enterprise ICT support across hardware, networking, patching, access controls, and backups.",
        details: [
          "Diagnosed and resolved hardware, software, printer, and peripheral faults.",
          "Troubleshot LAN/WAN, Wi-Fi, firewall, and workstation connectivity issues.",
          "Supported patching, virus scanning, user permissions, backups, DR, and software testing.",
        ],
        tags: ["Tier 1–2 IT", "Networking", "Security Ops"],
      },
    ],
  },
  {
    id: "chapter-4",
    number: "04",
    name: "THE BUILDER",
    shortName: "Builder",
    label: "Turning ideas into solutions",
    subtitle: "Selected software builds, data tools & innovation prototypes",
    theme: "Projects & Innovation",
    intro:
      "Turning operational understanding into working software—each display represents a verified build or hackathon prototype solving a specific bottleneck.",
    zOffset: -54,
    cameraPos: [0, 6.0, -40.8],
    cameraTarget: [0, 1.0, -54],
    palette: {
      sky: "#141414",
      fog: "#141414",
      ground: "#111111",
      platform: "#1B1B1B",
      structure: "#F8F9F6",
      secondary: "#525252",
      isDark: true,
    },
    nodes: [
      {
        id: "c4-zra",
        chapterId: "chapter-4",
        title: "Smart Invoice & Tax Validator",
        eyebrow: "ZRA-SMARTX · Live App",
        position: [-3.9, 0.9, -55.4],
        sculpture: "monolith",
        summary:
          "Local-first pre-submission validator for Zambia Revenue Authority XML, JSON, and CSV invoice files.",
        problemSolved:
          "SMEs encounter frequent filing rejections from minor TPIN, date, and VAT formatting errors paired with unclear error messages.",
        contribution:
          "Built the browser validation UI, file parsers, deterministic auto-fix preview with accept/reject controls, and automated tests.",
        technologies: ["React", "TypeScript", "Automated Tests"],
        details: [
          "Runs completely in the browser with side-by-side correction review.",
          "Verifies TPIN, date, and VAT rules before submission.",
        ],
        tags: ["React", "TypeScript", "Tax Tech"],
        links: [
          {
            label: "Live App",
            href: "https://zra-smartx.vercel.app",
            external: true,
          },
          {
            label: "GitHub Repo",
            href: "https://github.com/Chikothe3rd/ZRA-SMARTX",
            external: true,
          },
        ],
      },
      {
        id: "c4-drillhole",
        chapterId: "chapter-4",
        title: "Drillhole Explorer",
        eyebrow: "Mining & Data · Live App",
        position: [-1.3, 1.0, -56.4],
        sculpture: "disc",
        summary:
          "Validates exploration drill-hole CSVs, calculates minimum-curvature paths, and plots plan/section SVG views.",
        problemSolved:
          "Typing mistakes across collar, survey, and assay tables can misplace copper intercepts underground.",
        contribution:
          "Implemented local CSV parsing (preserving blank grades as missing), trajectory math, intercept listing, and SVG visualizations.",
        technologies: ["JavaScript", "SVG", "Minimum Curvature"],
        details: [
          "Flags overlaps, sampling gaps, invalid angles/grades, and orphan IDs.",
          "Zero server upload—files stay on the user's device.",
        ],
        tags: ["JavaScript", "SVG", "Mining Data"],
        links: [
          {
            label: "Live App",
            href: "https://drillhole-explorer-chikoma.vercel.app",
            external: true,
          },
          {
            label: "GitHub Repo",
            href: "https://github.com/Chikothe3rd/drillhole-explorer",
            external: true,
          },
        ],
      },
      {
        id: "c4-asm",
        chapterId: "chapter-4",
        title: "ASM Safety Register",
        eyebrow: "Offline PWA · Live App",
        position: [1.3, 1.0, -56.4],
        sculpture: "beacon",
        summary:
          "Offline-first safety inspection tool for artisanal and small-scale mining sites with urgent risk scoring.",
        problemSolved:
          "Online-only apps fail at remote mining sites with weak or zero phone signal.",
        contribution:
          "Built the service worker offline cache, 9-check weighted scoring engine with 3 critical hard-stop hazards, and CSV export.",
        technologies: ["JavaScript", "Service Worker", "Offline PWA"],
        details: [
          "Failing ground support, fresh air, or no child labour triggers Stop work immediately.",
          "Sorts sites by urgency for revisit prioritization.",
        ],
        tags: ["Offline PWA", "Safety", "Mining"],
        links: [
          {
            label: "Live App",
            href: "https://asm-safety-register-chikoma.vercel.app",
            external: true,
          },
          {
            label: "GitHub Repo",
            href: "https://github.com/Chikothe3rd/asm-safety-register",
            external: true,
          },
        ],
      },
      {
        id: "c4-dqapi",
        chapterId: "chapter-4",
        title: "Data Quality API",
        eyebrow: "Python & FastAPI · Live",
        position: [3.9, 0.9, -55.4],
        sculpture: "prism",
        summary:
          "CSV profiling service finding missing values, duplicates, wrong types, casing drift, and median-based outliers.",
        problemSolved:
          "Reports and AI models degrade silently when bad rows, duplicate records, or inconsistent tokens slip into CSV datasets.",
        contribution:
          "Engineered the decoupled pure-stdlib Python profiler, FastAPI layer, streaming 2 MB upload guard, and browser interface.",
        technologies: ["Python", "FastAPI", "REST API"],
        details: [
          "Uses median-based outliers so extreme values cannot skew the mean.",
          "Includes interactive OpenAPI documentation at /docs.",
        ],
        tags: ["Python", "FastAPI", "Data Quality"],
        links: [
          {
            label: "Live App",
            href: "https://data-quality-api-chikoma.vercel.app",
            external: true,
          },
          {
            label: "GitHub Repo",
            href: "https://github.com/Chikothe3rd/data-quality-api",
            external: true,
          },
        ],
      },
      {
        id: "c4-infratower",
        chapterId: "chapter-4",
        title: "Smart Tower Monitoring Platform",
        eyebrow: "INFRATEL & UNZA iHub Hackathon",
        position: [-2.1, 1.2, -52.3],
        sculpture: "mast",
        summary:
          "Single-pane NOC dashboard uniting live tower alerts, mapping, RBAC, and Python anomaly flags.",
        problemSolved:
          "Disconnected monitoring tools flood telecom operators with alerts lacking SLA or priority context.",
        contribution:
          "Shaped the NOC interface, role-based access layout, mapping structure, and anomaly-flagging integration concept.",
        technologies: ["React", "Node.js", "PostgreSQL", "Python"],
        details: [
          "Designed to flag fuel theft and equipment wear patterns.",
          "Built for the INFRATEL and UNZA iHub Hackathon.",
        ],
        tags: ["React", "Node.js", "Python"],
        links: [
          {
            label: "GitHub Repo",
            href: "https://github.com/Chikothe3rd/InfraTowerUIP",
            external: true,
          },
        ],
      },
      {
        id: "c4-campus-agri",
        chapterId: "chapter-4",
        title: "Campus Eats, AmaniYield & ECO-Sentinel",
        eyebrow: "Web Apps & Innovation",
        position: [2.1, 1.0, -52.3],
        sculpture: "cluster",
        summary:
          "Additional builds spanning campus logistics, climate-resilient AgriTech, and conservation software.",
        problemSolved:
          "Fragmented campus food handoffs, low-data rural market visibility, and accessible conservation reporting.",
        contribution:
          "Built role-separated Campus Eats dashboards, AmaniYield low-data prototype, ECO-Sentinel (Top 50 Innovator), and BongoHive Green Code build.",
        technologies: ["React", "TypeScript", "Supabase", "AgriTech"],
        details: [
          "Campus Eats: buyer, vendor, and runner order tracking.",
          "AmaniYield: climate resilience and fair pricing concept.",
          "ECO-Sentinel: PachiPanda Challenge Top 50 Innovator in Zambia.",
        ],
        tags: ["Campus Eats", "AmaniYield", "ECO-Sentinel"],
        links: [
          {
            label: "AmaniYield Live",
            href: "https://amani-yield.vercel.app",
            external: true,
          },
          {
            label: "Campus Eats Repo",
            href: "https://github.com/Chikothe3rd/Cuz-Campus-Eats",
            external: true,
          },
        ],
      },
    ],
  },
  {
    id: "chapter-5",
    number: "05",
    name: "THE FUTURE",
    shortName: "Future",
    label: "Building technology for Africa",
    subtitle: "THE JOURNEY IS STILL BEING WRITTEN.",
    theme: "Future Direction",
    intro:
      "The road ahead focuses on deepening engineering skill and shipping reliable products. These are active ambitions and areas of growth—not completed claims.",
    zOffset: -72,
    cameraPos: [0, 5.8, -58.2],
    cameraTarget: [0, 1.4, -72.8],
    palette: {
      sky: "#111111",
      fog: "#111111",
      ground: "#0E0E0E",
      platform: "#181818",
      structure: "#2C2C2C",
      secondary: "#737373",
      isDark: true,
    },
    nodes: [
      {
        id: "c5-ai-mobile",
        chapterId: "chapter-5",
        title: "AI Engineering & Mobile App Development",
        eyebrow: "Future Direction",
        position: [-3.4, 1.2, -71.5],
        sculpture: "tower",
        statusNote: "Ambition & Area of Development",
        summary:
          "Growing from foundational AI coursework and web apps into applied AI engineering and cross-platform mobile development.",
        details: [
          "Focus on lightweight, offline-resilient mobile experiences suited to African connectivity.",
          "Deepening practical data and applied AI engineering workflows.",
        ],
        tags: ["AI Engineering", "Mobile Development", "Offline-First"],
      },
      {
        id: "c5-security-products",
        chapterId: "chapter-5",
        title: "Cybersecurity & Software Products",
        eyebrow: "Future Direction",
        position: [0, 1.5, -73.4],
        sculpture: "beacon",
        statusNote: "Ambition & Area of Development",
        summary:
          "Combining secure infrastructure habits with product engineering to create trustworthy, maintainable software products.",
        details: [
          "Advancing practical security operations, access control, and software testing.",
          "Moving prototypes toward dependable, user-tested products.",
        ],
        tags: ["Cybersecurity", "Software Products", "Reliability"],
      },
      {
        id: "c5-entrepreneurship",
        chapterId: "chapter-5",
        title: "Digital Entrepreneurship & African Tech Innovation",
        eyebrow: "Long-Term Vision",
        position: [3.4, 1.2, -71.5],
        sculpture: "arch",
        statusNote: "Ambition & Area of Development",
        summary:
          "Contributing to practical, homegrown technology across Zambia and Africa—spanning mining, agriculture, SME compliance, and education.",
        details: [
          "Open to graduate engineering roles, collaborations, and early-stage ventures.",
          "Grounded in continuous learning and measurable usefulness.",
        ],
        tags: ["Entrepreneurship", "Africa Tech", "Innovation"],
        links: [
          { label: "Explore My Work", href: "/#work" },
          { label: "Download My CV", href: LINKS.cvUrl, external: true },
          { label: "Let's Connect", href: "/#contact" },
        ],
      },
    ],
  },
];

export const TOTAL_JOURNEY_NODES = JOURNEY_CHAPTERS.reduce(
  (sum, chapter) => sum + chapter.nodes.length,
  0
);
