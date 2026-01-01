import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Services from "@/components/Services";
import Workflow from "@/components/Workflow";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";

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
      <Testimonials />
      <Experience />
      <Contact />
    </>
  );
}
