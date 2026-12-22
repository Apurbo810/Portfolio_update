import Education from "./sections/Education";
import Hero from "./sections/Hero";
import Skills from "./sections/Skill";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";

export default function Page() {
  return (
<main className="bg-tech-pattern max-w-[1600px] mx-auto">
  
      <section id="home" className="scroll-mt-20">
        <Hero />
      </section>

      <section id="skills" className="scroll-mt-20">
        <Skills />
      </section>

      <section id="projects" className="scroll-mt-20">
        <Projects />
      </section>

      <section id="education" className="scroll-mt-20">
        <Education />
      </section>

      <Contact />
    </main>
  );
}
