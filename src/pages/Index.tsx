import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { Experience } from "../components/Experience";
import { Skills } from "../components/Skills";
import { Education } from "../components/Education";
import { Section } from "../components/Section";
import { BurgerMenu } from "../components/BurgerMenu";
import { TopControls } from "../components/TopControls";
import { Portfolio } from "../components/Portfolio";
import { AIFocus, ProfessionalProjects, Reflections, BeyondWork } from "../components/Editorial";

const Index = () => (
  <div className="min-h-screen relative overflow-x-clip">
    <div className="ambient-bg" aria-hidden="true"/>
    <BurgerMenu/>
    <TopControls/>
    <main className="relative z-10">
      <Section className="hero-section"><Hero/></Section>
      <Section id="about"><About/></Section>
      <Section id="ai"><AIFocus/></Section>
      <Section id="skills"><Skills/></Section>
      <Section id="experience"><Experience/></Section>
      <Section id="projects"><ProfessionalProjects/></Section>
      <Section id="portfolio"><Portfolio/></Section>
      <Section id="reflections"><Reflections/></Section>
      <Section id="education"><Education/></Section>
      <Section id="personal"><BeyondWork/></Section>
    </main>
    <footer className="relative z-10 border-t py-8 text-center text-sm text-muted-foreground">Fabio Dell'Onte · 2026</footer>
  </div>
);
export default Index;
