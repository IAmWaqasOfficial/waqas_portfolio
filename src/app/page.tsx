import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Services from "@/components/Services";
import Workflow from "@/components/Workflow";
import Stats from "@/components/Stats";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <Services />
      <Workflow />
      <Skills />
      <Projects />
      <Contact />
    </>
  );
}
