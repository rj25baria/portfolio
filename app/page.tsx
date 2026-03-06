import ThreeScene from "@/components/ThreeScene";
import Hero from "@/components/Hero";
import ProjectMatrix from "@/components/ProjectMatrix";
import Certificates from "@/components/Certificates";
import InternshipTimeline from "@/components/InternshipTimeline";
import SkillSet from "@/components/SkillSet";
import Contributions from "@/components/Contributions";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative w-full overflow-hidden">
      <ThreeScene />
      <Hero />
      <ProjectMatrix />
        <Certificates />
      <InternshipTimeline />
      <SkillSet />
      <Contributions />
      <Contact />
      <Footer />
    </div>
  );
}
