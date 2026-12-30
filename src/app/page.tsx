import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import Work from "@/components/Work";
import Experience from "@/components/Experience";
import Background from "@/components/Background";
import InnovationLab from "@/components/InnovationLab";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <Story />
        <Work />
        <Experience />
        <Background />
        <InnovationLab />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
