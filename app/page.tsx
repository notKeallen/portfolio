import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { person, site, stack } from "@/content";

const profile = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  jobTitle: person.role,
  url: site.url,
  sameAs: [person.github, person.linkedin],
  address: { "@type": "PostalAddress", addressLocality: person.city, addressCountry: person.country },
  knowsAbout: stack.flatMap((group) => group.items),
};

export default function Home() {
  return (
    <>
      <a className="skip" href="#projects">
        Skip to the projects
      </a>
      <Hero />
      <main>
        <Projects />
        <Experience />
        <About />
      </main>
      <Contact />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
