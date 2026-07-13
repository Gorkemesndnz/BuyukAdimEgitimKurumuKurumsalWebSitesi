import { GalleryCard } from "@/components/blocks/gallery-card";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { galleryItems } from "@/data/content";

export function HomeGalleryPreviewSection() {
  return (
    <section className="container-page section-space">
      <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Kurumdan kareler"
          title="Sıcak, düzenli ve öğrenmeye açık alanlar."
          description="Gerçek kurum fotoğrafları teslim edildiğinde bu alanlar sınıflar, etkinlikler ve merkez ortamıyla güncellenecek."
        />
        <ButtonLink href="/galeri" variant="secondary" icon>
          Galeriyi inceleyin
        </ButtonLink>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {galleryItems.slice(0, 4).map((item, index) => (
          <GalleryCard key={item.title} item={item} large={index === 0} />
        ))}
      </div>
    </section>
  );
}
