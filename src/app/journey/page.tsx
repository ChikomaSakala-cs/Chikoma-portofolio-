import type { Metadata } from "next";
import JourneyExperience from "@/components/journey/JourneyExperience";

export const metadata: Metadata = {
  title:
    "From Matero to Building Technology for Africa — 3D Career Journey | Chikoma Sakala",
  description:
    "Five chronological chapters in 3D tracing Chikoma Sakala's journey from Matero, Lusaka and Cavendish University Zambia to enterprise IT, software builds, and African technology innovation.",
};

export default function JourneyPage() {
  return <JourneyExperience />;
}
