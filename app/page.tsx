import ClientOnly from "./components/ClientOnly";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProjectsGrid from "./components/ProjectsGrid";
import ExperienceTimeline from "./components/ExperienceTimeline";
import TechStack from "./components/TechStack";
import ContactForm from "./components/ContactForm";

export default function Page() {
  return (
    <ClientOnly>
      <Navbar />
      <main>
        <Hero />

        {/* About */}
        <section id="about" className="scroll-mt-24 py-20">
          <h2 className="mb-6 inline-block rounded-lg bg-white/5 px-4 py-2 text-xl font-semibold">
            Who I Am
          </h2>
          <p className="max-w-3xl leading-relaxed text-muted">
            I’m Jayant — a full-stack & AI developer based in Chandigarh, India, focused on building
            elegant, practical products with fast UX and clean code.
          </p>
        </section>

        <ProjectsGrid />
        <TechStack />
        <ExperienceTimeline />

        {/* Contact */}
        <section id="contact" className="scroll-mt-24 py-20">
          <h2 className="mb-6 inline-block rounded-lg bg-white/5 px-4 py-2 text-xl font-semibold">
            Let’s Talk
          </h2>
          <ContactForm />
        </section>
      </main>
    </ClientOnly>
  );
}
