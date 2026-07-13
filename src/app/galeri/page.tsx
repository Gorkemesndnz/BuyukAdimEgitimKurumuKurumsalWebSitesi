import type { Metadata } from "next";
import { GalleryCard } from "@/components/blocks/gallery-card";
import { PageIntro } from "@/components/blocks/page-intro";
import { galleryItems } from "@/data/content";

export const metadata: Metadata = { title: "Galeri", description: "Özel Büyük Adım'ın merkez ortamı, eğitim alanları ve kurumdan kareleri." };

export default function GalleryPage() {
  return <><PageIntro eyebrow="Galeri" title="Kurumdan kareler." description="Merkez ortamı, eğitim alanları ve etkinliklerden fotoğraflar bu alanda yer alacaktır." /><section className="container-page section-space"><div className="mb-8 rounded-2xl border border-brand/10 bg-sand p-5 text-sm leading-6 text-ink-soft">Görsel kullanımında öğrenci ve aile mahremiyeti esastır. Yayına alınacak her fotoğraf için gerekli izinler kurum tarafından doğrulanmalıdır.</div><div className="grid auto-rows-[13rem] gap-4 sm:grid-cols-2 lg:grid-cols-3">{galleryItems.map((item, index) => <GalleryCard key={item.title} item={item} large={index === 0 || index === 3} />)}</div></section></>;
}
