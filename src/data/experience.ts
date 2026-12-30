export interface ExperienceItem {
  id: string;
  period: string;
  title: string;
  organization: string;
  location: string;
  type: string;
  summary: string;
  responsibilities: string[];
  highlight?: string;
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "quest-financial",
    period: "Jun 2026 – Nov 2026",
    title: "IT Assistant",
    organization: "Quest Financial Services",
    location: "Lusaka, Zambia",
    type: "Enterprise IT",
    summary:
      "Provided Tier 1–2 ICT support across departments alongside networking, endpoint security, user access, and backup/disaster recovery operations.",
    responsibilities: [
      "Diagnosed and resolved hardware, software, printer, and peripheral faults across departments.",
      "Troubleshot LAN/WAN, Wi-Fi, firewall, and workstation connectivity issues with the ICT team.",
      "Supported updates, patching, virus scanning, and secure workstation configurations.",
      "Assisted with user account administration, access permissions, backups, disaster recovery, and software testing.",
      "Supported OS/office software deployment and IT equipment issue and tracking.",
    ],
    highlight: "Tier 1–2 Enterprise ICT",
  },
  {
    id: "asm-digital-system",
    period: "Feb 2026 – Apr 2026",
    title: "Program Support Assistant & Usability Tester",
    organization: "ASM Digital System · Impact Hub Lusaka",
    location: "Lusaka, Zambia",
    type: "UNDP & Ministry of Mines",
    summary:
      "Collaborated with UNDP and the Ministry of Mines and Minerals Development on functionality testing, defect logging, infrastructure setup, and stakeholder onboarding.",
    responsibilities: [
      "Tested digital system functionality and usability to uncover issues affecting real users.",
      "Documented defects found during testing to strengthen reliability and user experience.",
      "Assisted stakeholders with onboarding and practical technical navigation.",
      "Supported infrastructure setup and end-user guidance throughout rollout.",
    ],
    highlight: "UNDP & Ministry of Mines",
  },
  {
    id: "impact-hub-lusaka",
    period: "May 2025 – Jan 2026",
    title: "IT Officer & Communications Officer",
    organization: "Impact Hub Lusaka",
    location: "Lusaka, Zambia",
    type: "IT & Systems",
    summary:
      "Contributed to designing, deploying, and testing an internal LMS, authored user guides, and maintained daily ICT operations and digital communications.",
    responsibilities: [
      "Contributed to design, deployment, and testing of an internal Learning Management System (LMS).",
      "Prepared user guides and technical documentation for staff and learners.",
      "Coordinated across teams to identify technology needs and practical solutions.",
      "Maintained and troubleshot ICT equipment and provided desktop/end-user support.",
      "Supported the organization's digital communications.",
    ],
    highlight: "500+ LMS Users · 60% Admin Reduction",
  },
  {
    id: "un-youth-cavendish",
    period: "Mar 2024 – Apr 2025",
    title: "Technical Support Officer",
    organization: "United Nations Youth Chapter, Cavendish University",
    location: "Lusaka, Zambia",
    type: "Part-Time",
    summary:
      "Installed and tested communication software while supporting networking, projector, and audiovisual systems during events and meetings.",
    responsibilities: [
      "Installed and tested internal communication software for team operations.",
      "Supported networking, projectors, and audiovisual equipment during live events and meetings.",
      "Resolved technical disruptions quickly to keep sessions running smoothly.",
    ],
    highlight: "AV & Event Infrastructure",
  },
  {
    id: "law-bridge-zambia",
    period: "May 2023 – Jan 2024",
    title: "Web Developer & Graphic Designer",
    organization: "Law Bridge Zambia",
    location: "Lusaka, Zambia",
    type: "Volunteer",
    summary:
      "Developed and maintained organizational web pages, ran usability fixes, and designed digital materials for civic communications reaching 1M+ views.",
    responsibilities: [
      "Developed and maintained web pages and customized layouts based on team feedback.",
      "Tested pages for functionality and usability, fixing display and performance errors.",
      "Designed graphics and digital materials supporting public legal-literacy communications.",
    ],
    highlight: "1M+ Content Reach",
  },
  {
    id: "zion-visuals",
    period: "Jun 2021 – Present",
    title: "Founder — IT Technician & Visual Designer",
    organization: "Zion Visuals",
    location: "Lusaka, Zambia",
    type: "Independent Practice",
    summary:
      "Directing small-business visual identity design alongside practical IT maintenance and workstation security updates.",
    responsibilities: [
      "Designed brand identities, digital collateral, and print layouts for small businesses.",
      "Performed system maintenance, updates, and routine workstation troubleshooting.",
    ],
    highlight: "Independent Practice",
  },
];
