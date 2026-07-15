import { FaqList } from "@/components/blocks/faq-list";
import { SectionHeading } from "@/components/ui/section-heading";
import { homeFaqs } from "@/data/home";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeFaqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export function HomeFaqSection() {
  return (
    <>
      <section
        className="container-page section-space grid gap-10 lg:grid-cols-[.85fr_1.15fr]"
        aria-labelledby="home-faq-heading"
      >
        <SectionHeading
          titleId="home-faq-heading"
          eyebrow="Sıkça sorulanlar"
          title="İlk adımdan resmî yönlendirmeye, merak edilenler."
          description="Özel eğitim ve rehabilitasyon sürecinde ailelerin ilk görüşme, RAM, hizmet seçimi ve kurumla iletişim hakkında sık sorduğu sorular."
        />
        <FaqList items={homeFaqs} />
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
