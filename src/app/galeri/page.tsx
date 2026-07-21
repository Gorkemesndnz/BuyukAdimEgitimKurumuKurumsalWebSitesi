import type { Metadata } from "next";
import { GalleryLayoutGrid } from "@/components/blocks/gallery-layout-grid";
import { PageIntro } from "@/components/blocks/page-intro";
import { createPageMetadata } from "@/lib/metadata";
import { getGalleryContent } from "@/sanity/lib/gallery";
import { getGalleryPageContent } from "@/sanity/lib/page-content";
import { getSiteSettings } from "@/sanity/lib/settings";

export async function generateMetadata(): Promise<Metadata> {
  const [page, site] = await Promise.all([getGalleryPageContent(), getSiteSettings()]);
  return createPageMetadata({title: page.seo?.title || "Galeri", description: page.seo?.description || page.introDescription, path: "/galeri", site});
}

export default async function GalleryPage() {
  const [{albums, items}, page] = await Promise.all([getGalleryContent(), getGalleryPageContent()]);
  const visibleAlbums = albums.filter((album) => items.some((item) => item.albumId === album.id));
  return (
    <>
      <PageIntro eyebrow={page.introEyebrow} title={page.introTitle} description={page.introDescription} />
      <section className="container-page py-12 sm:py-16" aria-label="Kurum fotoğraf albümleri">
        <div className="space-y-14 sm:space-y-20">
          {visibleAlbums.map((album) => {
            const albumItems = items.filter((item) => item.albumId === album.id);

            return (
              <section key={album.id} id={`album-${album.slug}`} aria-labelledby={`${album.id}-title`} className="scroll-mt-32 md:scroll-mt-36">
                <div className="mb-6 max-w-2xl">
                  <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-brand">{album.tag}</p>
                  <h2 id={`${album.id}-title`} className="heading-section mt-2 text-ink">{album.title}</h2>
                  <p className="body-text-small mt-3 text-ink-soft">{album.description}</p>
                </div>
                <GalleryLayoutGrid items={albumItems} navigationItems={items} compact />
              </section>
            );
          })}
          {!visibleAlbums.length ? <p className="rounded-2xl border border-line bg-white p-8 text-center font-bold text-ink-soft">{page.emptyMessage}</p> : null}
        </div>
      </section>
    </>
  );
}
