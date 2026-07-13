import { FaqList } from "@/components/blocks/faq-list";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqs } from "@/data/content";

export function HomeFaqSection() {
  return (
    <section className="container-page section-space grid gap-10 lg:grid-cols-[.85fr_1.15fr]">
      <SectionHeading
        eyebrow="Sıkça sorulanlar"
        title="Ailelerin ilk sorularına kısa yanıtlar."
        description="Daha fazla bilgi için dilediğiniz zaman telefon veya WhatsApp üzerinden bize ulaşabilirsiniz."
      />
      <FaqList items={faqs} />
    </section>
  );
}
