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
  headline: "Software Engineer | IT Support | AI Enthusiast | Digital Specialist",
  subheadline:
    "I'm Chikoma Sakala, a Lusaka-based computing graduate building practical web applications, enterprise IT systems, and visual design that solve real-world problems.",
  roles: "Software Engineer | IT Support | AI Enthusiast | Digital Specialist",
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
    "Growing up in Matero, Lusaka, my interest in technology began with visual communication—founding Zion Visuals and creating web pages and civic campaigns for Law Bridge Zambia.",
    "At Cavendish University Zambia, completing a BSc in Computing (Merit) grounded that creativity in algorithms, AI, enterprise networking, and security alongside ICTAZ Licentiate Membership.",
    "Hands-on roles across the UN Youth Chapter, Impact Hub Lusaka (internal LMS and UNDP ASM Digital System testing), and Quest Financial Services brought those skills into daily operations.",
    "Today, I build browser-based tax validators, mining data tools, telecom monitoring concepts, and AgriTech prototypes while growing toward AI engineering, mobile apps, and African digital products.",
  ],
  milestones: [
    {
      year: "2021",
      label: "Matero & Zion Visuals",
      detail: "Freelance brand design and small-business IT support.",
    },
    {
      year: "2023",
      label: "Law Bridge Zambia",
      detail: "Web pages and digital campaigns reaching 1M+ views.",
    },
    {
      year: "2025",
      label: "Impact Hub Lusaka & LMS",
      detail: "Internal LMS rollout supporting 500+ users.",
    },
    {
      year: "2026",
      label: "BSc Computing & Enterprise IT",
      detail: "Merit (GPA 3.8), ASM QA (UNDP), Quest Financial IT.",
    },
    {
      year: "Next",
      label: "AI, Mobile & Software Products",
      detail: "Applied AI, mobile development, cybersecurity, and ventures.",
    },
  ] as StoryMilestone[],
  ledger: [
    { label: "Base", value: "Lusaka, Zambia" },
    { label: "Primary Focus", value: "Software Engineering & Web" },
    { label: "Supporting", value: "IT Support · AI · Design" },
    { label: "Education", value: "BSc Computing (Merit, 3.8 GPA)" },
    { label: "Affiliation", value: "ICTAZ Licentiate Member" },
  ],
} as const;
