export interface CredentialItem {
  institution: string;
  title: string;
  type: string;
  period: string;
  detail: string;
}

export const CREDENTIALS: CredentialItem[] = [
  {
    institution: "Cavendish University Zambia",
    title: "BSc in Computing (Merit)",
    type: "Academic Degree",
    period: "Oct 2026",
    detail:
      "GPA 3.8 (subject to official transcript confirmation) · ZAQA Verified, NQF Level 7. Selected coursework: Data Structures & Algorithms (A+), Artificial Intelligence (A), Network Security & Cryptology (A), Enterprise Networking (A).",
  },
  {
    institution: "ICTAZ",
    title: "Licentiate Membership",
    type: "Professional Body",
    period: "Nov 2026",
    detail:
      "Information and Communications Technology Association of Zambia.",
  },
  {
    institution: "Amazon",
    title: "Amazon Junior Software Developer Certificate",
    type: "Professional Certificate",
    period: "Verified",
    detail:
      "Software engineering fundamentals, application development, and structured testing.",
  },
  {
    institution: "Microsoft (Coursera)",
    title: "IT Support Specialist Professional Certificate",
    type: "Professional Certificate",
    period: "Dec 2025",
    detail:
      "6-course program covering secure networking, data backup, cybersecurity, and technical troubleshooting.",
  },
  {
    institution: "Cisco Learning & Certifications",
    title: "Security Operations Center (SOC)",
    type: "Course Certificate",
    period: "Oct 2025",
    detail:
      "Threat monitoring, incident triage, and security operations fundamentals.",
  },
  {
    institution: "Johns Hopkins University (Coursera)",
    title: "HTML, CSS & JavaScript for Web Developers",
    type: "Course Certificate",
    period: "Aug 2025",
    detail:
      "Responsive front-end engineering and interactive web applications.",
  },
  {
    institution: "Adobe (Coursera)",
    title: "Adobe Graphic Designer Professional Certificate",
    type: "Professional Certificate",
    period: "Sep 2025",
    detail:
      "Visual identity systems, layout craft, and digital communication design.",
  },
];

export interface HonorItem {
  title: string;
  organization: string;
  description: string;
}

export const HONORS_AND_COMMUNITY: HonorItem[] = [
  {
    title: "PachiPanda Challenge — Top 50 Innovator",
    organization: "ECO-Sentinel",
    description:
      "Built ECO-Sentinel, a conservation technology software solution recognized among the Top 50 Innovators in Zambia.",
  },
  {
    title: "Green Code Hackathon",
    organization: "BongoHive",
    description:
      "Built software to strengthen the daily work of agricultural extension officers in Zambia.",
  },
  {
    title: "Technovation Girls Mentor",
    organization: "Cleanlink Zambia",
    description:
      "Mentored young innovators building Cleanlink Zambia—an environmental tech initiative.",
  },
  {
    title: "Smart Solar Edu-hubs",
    organization: "Youthteammup",
    description:
      "Supported digital concepts for sustainable education hubs under Youthteammup.",
  },
];

export interface CapabilityGroup {
  index: string;
  title: string;
  focus: "Core" | "Supporting" | "Growing";
  skills: string[];
}

export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    index: "01",
    title: "Software Engineering",
    focus: "Core",
    skills: [
      "JavaScript & TypeScript",
      "React & Next.js",
      "Vue.js & Node.js",
      "Python & FastAPI",
      "HTML5, CSS3 & SVG",
      "PostgreSQL & Supabase",
      "Functional & Usability Testing",
      "Requirements Gathering",
    ],
  },
  {
    index: "02",
    title: "AI & Emerging Technology",
    focus: "Growing",
    skills: [
      "Artificial Intelligence Foundations",
      "Anomaly Detection Concepts",
      "CSV Data-Quality Profiling",
      "AI-Assisted Workflow Prototypes",
      "Offline-First Web Apps (PWA)",
      "Mobile App Development (Exploring)",
    ],
  },
  {
    index: "03",
    title: "Cybersecurity",
    focus: "Supporting",
    skills: [
      "User Access Controls",
      "Updates, Patching & Virus Scanning",
      "Secure Workstation Config",
      "Backup & Disaster Recovery",
      "Network Security & Cryptology",
      "Security Operations (SOC) Basics",
    ],
  },
  {
    index: "04",
    title: "IT Infrastructure",
    focus: "Supporting",
    skills: [
      "Windows, Linux & macOS",
      "LAN / WAN & Wi-Fi Diagnostics",
      "Firewall & Connectivity Support",
      "Workstation Deployment",
      "Hardware, Printers & AV Support",
      "Equipment Tracking & Docs",
    ],
  },
  {
    index: "05",
    title: "Product Design & Visual Communication",
    focus: "Supporting",
    skills: [
      "UI / UX Prototyping",
      "Brand Identity Systems",
      "Graphic Design",
      "Adobe Photoshop",
      "Canva Pro & Figma",
      "Digital Communications",
    ],
  },
];
