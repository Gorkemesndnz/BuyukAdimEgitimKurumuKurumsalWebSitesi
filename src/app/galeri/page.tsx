import type { Metadata } from "next";
import { GalleryLayoutGrid } from "@/components/blocks/gallery-layout-grid";
import { PageIntro } from "@/components/blocks/page-intro";
import { galleryItems } from "@/data/gallery";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({ title: "Galeri", description: "Özel Büyük Adım'ın merkez ortamı, eğitim alanları ve kurumdan kareleri.", path: "/galeri" });

export default function GalleryPage() {
  return (
    <>
      <PageIntro
        eyebrow="Galeri"
        title="Kurumdan kareler."
        description="Merkez ortamı, eğitim alanları ve etkinliklerden fotoğraflar bu alanda yer alacaktır."
      />
      <section className="container-page py-12 sm:py-16" aria-label="Kurum fotoğraf albümü">
        <GalleryLayoutGrid items={galleryItems} />
      </section>
    </>
  );
}
