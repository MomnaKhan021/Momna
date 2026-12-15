import Hero from "@/components/Hero";
import { ShotMarquee, NameMarquee } from "@/components/Marquees";
import Profile from "@/components/Profile";
import VideoIntro from "@/components/VideoIntro";
import Pillars from "@/components/Pillars";
import Services from "@/components/Services";
import SelectedWork from "@/components/SelectedWork";
import Audit from "@/components/Audit";
import CaseStudies from "@/components/CaseStudies";
import Journey from "@/components/Journey";
import Leadership from "@/components/Leadership";
import Skills from "@/components/Skills";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <ShotMarquee />
      <NameMarquee />
      <Profile />
      <VideoIntro />
      <Pillars />
      <Services />
      <SelectedWork />
      <Audit />
      <CaseStudies />
      <Journey />
      <Leadership />
      <Skills />
      <Faq />
      <Contact />
    </>
  );
}
