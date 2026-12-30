import { PROFILE } from "@/data/profile";

export function generateVCard(): string {
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:Sakala;Chikoma;;;",
    `FN:${PROFILE.name}`,
    `TITLE:${PROFILE.roles}`,
    "ORG:Chikoma Sakala · ICTAZ Licentiate Member",
    "TEL;TYPE=CELL,VOICE:+260974039280",
    `EMAIL;TYPE=PREF,INTERNET:${PROFILE.email}`,
    "ADR;TYPE=WORK:;;Lusaka;;;Zambia",
    `URL:${PROFILE.website}`,
    `NOTE:ICTAZ Licentiate Member | GitHub: ${PROFILE.github} | Behance: ${PROFILE.behance} | LinkedIn: ${PROFILE.linkedin}`,
    "END:VCARD",
  ];

  return `${lines.join("\r\n")}\r\n`;
}

export function downloadVCard(): void {
  if (typeof window === "undefined") return;

  const vcard = generateVCard();
  const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "Chikoma_Sakala.vcf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
}
