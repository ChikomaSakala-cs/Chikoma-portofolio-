export const LINKS = {
  github: "https://github.com/Chikothe3rd",
  behance: "https://www.behance.net/zambianscout/projects",
  behanceLabel: "behance.net/zambianscout/projects",
  linkedin: "https://www.linkedin.com/in/chikoma-sakala-8ab64429b/",
  website: "https://chikoma-portofolio.vercel.app",
  cvUrl: "/Chikoma_Sakala_CV.pdf",
} as const;

export const PROFILE = {
  name: "Chikoma Sakala",
  brand: "CHIKOMA.",
  location: "Lusaka, Zambia",
  headline: "I build technology that solves real problems.",
  subheadline:
    "I'm Chikoma Sakala, a Zambian computing graduate, software developer and technology enthusiast exploring the intersection of software engineering, AI and digital innovation. I enjoy transforming ideas into practical digital solutions that address real-world challenges.",
  roles: "Software Developer · Computing Graduate · Cybersecurity & Visual Design",
  availability: "Open to graduate software engineering & IT opportunities",
  credential: "ICTAZ Licentiate Member",
  motto: "Just code yourself one day at a time.",
  email: "sakalajrchikoma@gmail.com",
  phone: "+260 974 039 280",
  phoneHref: "tel:+260974039280",
  github: LINKS.github,
  behance: LINKS.behance,
  behanceLabel: LINKS.behanceLabel,
  linkedin: LINKS.linkedin,
  website: LINKS.website,
  cvUrl: LINKS.cvUrl,
} as const;

export interface MetricItem {
  value: string;
  label: string;
}

export const HERO_METRICS: MetricItem[] = [
  { value: "5 Live", label: "Deployed Web Apps" },
  { value: "2+ Yrs", label: "Enterprise IT & Web" },
  { value: "500+", label: "LMS Users" },
  { value: "1M+", label: "Content Reach" },
];

export interface StoryMilestone {
  year: string;
  label: string;
  detail: string;
}

export const STORY = {
  headline: "From Matero to building software that serves real people.",
  paragraphs: [
    "Growing up in Matero, Lusaka, my path into technology started with curiosity for visual communication—designing brand identities through Zion Visuals and creating public web pages and civic campaigns at Law Bridge Zambia.",
    "At Cavendish University Zambia, completing a BSc in Computing (Merit) grounded that creativity in data structures, artificial intelligence, enterprise networking, and network security—alongside becoming a Licentiate Member of ICTAZ.",
    "Hands-on IT roles brought those fundamentals into daily operations: supporting campus AV and networking at the UN Youth Chapter, contributing to an internal LMS at Impact Hub Lusaka, conducting usability testing for the ASM Digital System with UNDP and the Ministry of Mines, and delivering Tier 1–2 enterprise support and security operations at Quest Financial Services.",
    "Today, my focus is software engineering and digital innovation—building browser-based tax validators, mining data tools, telecom monitoring concepts, and climate-resilient prototypes while working toward mobile development, applied AI, and scalable African technology products.",
  ],
  milestones: [
    {
      year: "2021",
      label: "Matero & Zion Visuals",
      detail: "Started freelance graphic design, brand systems, and small-business IT support.",
    },
    {
      year: "2023",
      label: "Law Bridge Zambia",
      detail: "Built public web pages and civic digital campaigns reaching 1M+ views.",
    },
    {
      year: "2025",
      label: "Impact Hub Lusaka & LMS",
      detail: "Contributed to deploying and documenting an internal LMS for 500+ users.",
    },
    {
      year: "2026",
      label: "BSc Computing & Enterprise IT",
      detail: "Graduated with Merit (GPA 3.8), tested ASM Digital System (UNDP), joined Quest IT.",
    },
    {
      year: "Next",
      label: "Applied AI & Software Products",
      detail: "Deepening mobile engineering, AI systems, cybersecurity, and entrepreneurship.",
    },
  ] as StoryMilestone[],
  ledger: [
    { label: "Base", value: "Lusaka, Zambia" },
    { label: "Primary Focus", value: "Software Engineering & Web" },
    { label: "Supporting", value: "Cybersecurity · IT · Design" },
    { label: "Education", value: "BSc Computing (Merit, 3.8 GPA)" },
    { label: "Affiliation", value: "ICTAZ Licentiate Member" },
  ],
} as const;
