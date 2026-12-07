import Hero from "@/components/Hero";
import StatsBand from "@/components/StatsBand";
import Audit from "@/components/Audit";
import About from "@/components/About";
import VideoIntro from "@/components/VideoIntro";
import Journey from "@/components/Journey";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Projects from "@/components/Projects";
import CaseStudies from "@/components/CaseStudies";
import Skills from "@/components/Skills";
import Leadership from "@/components/Leadership";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBand />
      <Audit />
      <About />
      <VideoIntro />
      <Journey />
      <Services />
      <Process />
      <Projects />
      <CaseStudies />
      <Skills />
      <Leadership />
      <Faq />
      <Contact />
    </>
  );
}
