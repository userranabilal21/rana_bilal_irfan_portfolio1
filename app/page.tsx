import { About } from "@/components/sections/About";
import { Achievements } from "@/components/sections/Achievements";
import { Connect } from "@/components/sections/Connect";
import { Contact } from "@/components/sections/Contact";
import { CreativeShowcase } from "@/components/sections/CreativeShowcase";
import { Experience } from "@/components/sections/Experience";
import { Faq } from "@/components/sections/Faq";
import { GitHubLive } from "@/components/sections/GitHubLive";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { Skills } from "@/components/sections/Skills";

/**
 * The original homepage structure is preserved in full: every section that was
 * here before is still here, in the same order. The FAQ section is additive,
 * and each section also has a dedicated route with its complete detail.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Services />
      <CreativeShowcase />
      <GitHubLive />
      <Achievements />
      <Faq limit={6} showAllLink />
      <Connect />
      <Contact />
    </>
  );
}
