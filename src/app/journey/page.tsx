import type { Metadata } from "next";
import JourneyExperience from "@/components/journey/JourneyExperience";

export const metadata: Metadata = {
  title: "THE CHIKOMA EXPERIENCE — 3D Career Journey | Chikoma Sakala",
  description:
    "An interactive 3D journey through the origins, education, enterprise IT experience, software builds, and future vision of Chikoma Sakala.",
};

export default function JourneyPage() {
  return <JourneyExperience />;
}
