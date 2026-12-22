import { faqs } from "@/content/faq";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

const personId = `${site.url}/#person`;
const websiteId = `${site.url}/#website`;

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: site.name,
      url: `${site.url}/`,
      image: `${site.url}/opengraph-image.png`,
      jobTitle: "Full-Stack Developer",
      description: site.description,
      email: `mailto:${site.email}`,
      sameAs: [site.linkedin, site.github],
      worksFor: [
        { "@type": "Organization", name: "Lexon Indonesia" },
        { "@type": "Organization", name: "CoreWorks Studio" },
      ],
      address: { "@type": "PostalAddress", addressLocality: "Yogyakarta", addressCountry: "ID" },
      knowsAbout: [
        "Web development",
        "Android development",
        "iOS development",
        "Desktop software",
        "Backend development",
        "GIS",
      ],
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: `${site.url}/`,
      name: site.name,
      inLanguage: "en",
      publisher: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      "@id": `${site.url}/#page`,
      url: `${site.url}/`,
      name: site.title,
      description: site.description,
      inLanguage: "en",
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
    },
    {
      "@type": "ItemList",
      name: "Selected projects",
      itemListElement: projects
        .filter((p) => p.href)
        .map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "CreativeWork",
            name: p.title,
            url: p.href,
            about: p.tags,
            contributor: { "@id": personId },
          },
        })),
    },
    {
      "@type": "FAQPage",
      "@id": `${site.url}/#faq`,
      mainEntity: faqs.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};
