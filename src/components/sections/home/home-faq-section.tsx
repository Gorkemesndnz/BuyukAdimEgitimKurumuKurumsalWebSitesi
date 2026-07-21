import { FaqList } from "@/components/blocks/faq-list";
import { SectionHeading } from "@/components/ui/section-heading";
import type { HomePageContent, SectionContent } from "@/sanity/lib/marketing";

export function HomeFaqSection({copy, items}: {copy: SectionContent; items: HomePageContent["faqs"]}) {
  if (!items.length) return null;
  const faqSchema = {"@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map((item) => ({"@type": "Question", name: item.question, acceptedAnswer: {"@type": "Answer", text: item.answer}}))};
  return (
    <>
      <section
        className="container-page section-space grid gap-10 lg:grid-cols-[.85fr_1.15fr]"
        aria-labelledby="home-faq-heading"
      >
        <SectionHeading
          titleId="home-faq-heading"
          eyebrow={copy.eyebrow}
          title={copy.title}
          description={copy.description}
        />
        <FaqList items={items} />
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
