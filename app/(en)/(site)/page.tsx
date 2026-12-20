import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Expertise } from "@/components/expertise";
import { FaqSection } from "@/components/faq-section";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";
import { TechContext } from "@/components/tech-context";
import { faqPillarEn, profile } from "@/lib/content";
import { getProjects } from "@/lib/projects";

export const revalidate = 60;

export default async function Home() {
  const projects = await getProjects();
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        "@id": `${profile.siteUrl}/#faq`,
        inLanguage: "en",
        mainEntity: faqPillarEn.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
      {
        "@type": "ItemList",
        "@id": `${profile.siteUrl}/#projects`,
        name: "Selected projects — Tsefack Calvin Klein",
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: project.title,
          url: `${profile.siteUrl}/work/${project.slug}`,
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Hero locale="en" />
      <Marquee locale="en" />
      <About locale="en" />
      <Projects projects={projects} locale="en" />
      <Expertise locale="en" />
      <Experience locale="en" />
      <Skills locale="en" />
      <TechContext locale="en" />
      <FaqSection locale="en" />
      <Contact locale="en" />
    </>
  );
}
