export const LAB_STATUSES = [
  "All",
  "Completed",
  "In Development",
  "Experimental",
  "Planned",
] as const;

export type LabStatus = (typeof LAB_STATUSES)[number];

export interface InnovationItem {
  id: string;
  title: string;
  status: Exclude<LabStatus, "All">;
  domain: string;
  summary: string;
  focusAreas: string[];
  repoUrl?: string;
  liveUrl?: string;
}

export const INNOVATION_ITEMS: InnovationItem[] = [
  {
    id: "lab-data-quality",
    title: "Data Quality API",
    status: "Completed",
    domain: "Python · Data Reliability",
    summary:
      "Production-deployed CSV profiler with median-based outlier detection, streaming 2 MB limit, and a decoupled pure-stdlib analysis engine.",
    focusAreas: ["Python", "FastAPI", "OpenAPI"],
    repoUrl: "https://github.com/Chikothe3rd/data-quality-api",
    liveUrl: "https://data-quality-api-chikoma.vercel.app",
  },
  {
    id: "lab-offline-safety",
    title: "Offline-First Field Safety PWA",
    status: "Completed",
    domain: "Mining Safety · Service Workers",
    summary:
      "Browser inspection workflow built to operate without connectivity at small-scale mining sites, featuring critical hard-stop risk rules.",
    focusAreas: ["PWA", "Service Worker", "Offline Storage"],
    repoUrl: "https://github.com/Chikothe3rd/asm-safety-register",
    liveUrl: "https://asm-safety-register-chikoma.vercel.app",
  },
  {
    id: "lab-mobile-track",
    title: "Mobile Application Engineering Track",
    status: "In Development",
    domain: "Mobile · Product Engineering",
    summary:
      "Building practical cross-platform mobile skills focused on low-bandwidth, offline-resilient interfaces for Zambian field users.",
    focusAreas: ["Cross-Platform", "Offline Sync", "Mobile UX"],
  },
  {
    id: "lab-agri-intelligence",
    title: "AI-Assisted Crop & Extension Intelligence",
    status: "Experimental",
    domain: "Applied AI · AgriTech",
    summary:
      "Exploring lightweight decision-support prototypes extending ideas from AmaniYield and BongoHive's Green Code Hackathon.",
    focusAreas: ["AgriTech", "Applied AI", "Low-Data Design"],
    repoUrl: "https://github.com/Chikothe3rd/AmaniYield-",
    liveUrl: "https://amani-yield.vercel.app",
  },
  {
    id: "lab-soc-telemetry",
    title: "Automated Security & SOC Telemetry Lab",
    status: "Experimental",
    domain: "Cybersecurity · Operations",
    summary:
      "Hands-on experiments in structured log triage, endpoint patching checklists, and anomaly alerting building on Cisco SOC coursework.",
    focusAreas: ["SOC", "Log Triage", "Patching"],
  },
  {
    id: "lab-sme-compliance",
    title: "Unified SME Compliance & Ops Suite",
    status: "Planned",
    domain: "SaaS · Digital Economy",
    summary:
      "Concept combining ZRA pre-submission invoice validation with lightweight record-keeping tailored to small Zambian businesses.",
    focusAreas: ["Compliance UX", "TypeScript", "SME Tooling"],
    repoUrl: "https://github.com/Chikothe3rd/ZRA-SMARTX",
    liveUrl: "https://zra-smartx.vercel.app",
  },
];
