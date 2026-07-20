import type { Metadata } from "next";
import { GalleryLayoutGrid } from "@/components/blocks/gallery-layout-grid";
import { PageIntro } from "@/components/blocks/page-intro";
import { galleryAlbums, galleryItems } from "@/data/gallery";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({ title: "Galeri", description: "Özel Büyük Adım'ın merkez ortamı, eğitim alanları ve kurumdan kareleri.", path: "/galeri" });

export default function GalleryPage() {
  return (
    <>
      <PageIntro
        title="Kurumdan kareler."
        description="Merkez ortamı, eğitim alanları ve etkinliklerden fotoğraflar bu alanda yer alacaktır."
      />
      <section className="container-page py-12 sm:py-16" aria-label="Kurum fotoğraf albümleri">
        <div className="space-y-14 sm:space-y-20">
          {galleryAlbums.map((album) => {
            const items = galleryItems.filter((item) => item.albumId === album.id);

            return (
              <section key={album.id} id={album.id} aria-labelledby={`${album.id}-title`} className="scroll-mt-32 md:scroll-mt-36">
                <div className="mb-6 max-w-2xl">
                  <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-brand">{album.tag}</p>
                  <h2 id={`${album.id}-title`} className="heading-section mt-2 text-ink">{album.title}</h2>
                  <p className="body-text-small mt-3 text-ink-soft">{album.description}</p>
                </div>
                <GalleryLayoutGrid items={items} navigationItems={galleryItems} compact />
              </section>
            );
          })}
        </div>
      </section>
    </>
  );
}
