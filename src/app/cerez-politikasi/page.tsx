import type { Metadata } from "next";
import { PageIntro } from "@/components/blocks/page-intro";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Çerez Politikası",
  description: "Web sitesinde kullanılan yerel depolama ve harici içerik tercihleri hakkında bilgi.",
  path: "/cerez-politikasi",
});

export default function CookiePolicyPage() {
  return (
    <>
      <PageIntro eyebrow="Gizlilik" title="Çerez Politikası" description="Site tercihlerinizi nasıl sakladığımızı ve harici içeriklerin ne zaman yüklendiğini açıklıyoruz." />
      <article className="container-page max-w-4xl py-14 sm:py-20">
        <p className="text-sm font-bold text-ink-soft">Son güncelleme: 15 Temmuz 2026</p>
        <div className="mt-8 grid gap-10 text-base leading-8 text-ink-soft">
          <section>
            <h2 className="text-2xl font-extrabold tracking-[-0.035em] text-ink">Bu sitede ne kullanılıyor?</h2>
            <p className="mt-3">Site şu anda analitik, davranış takibi veya reklam çerezi kullanmaz. Çerez ve harici içerik tercihiniz, tarayıcınızdaki yerel depolamada <strong className="text-ink">buyuk-adim-cookie-preferences-v1</strong> anahtarıyla saklanır. Bu kayıt kimliğinizi belirlemek için kullanılmaz.</p>
          </section>
          <section>
            <h2 className="text-2xl font-extrabold tracking-[-0.035em] text-ink">Harici içerikler</h2>
            <p className="mt-3">Google Haritalar ve YouTube içerikleri varsayılan olarak yüklenmez. “Harici içerikler” seçeneğine izin verdiğinizde tarayıcınız ilgili sağlayıcının sunucularına bağlanır; bu sağlayıcılar kendi teknolojileriyle cihaz veya bağlantı bilgisi işleyebilir. Reddettiğinizde harita ve video yerine yerel bir bilgilendirme alanı gösterilir.</p>
          </section>
          <section>
            <h2 className="text-2xl font-extrabold tracking-[-0.035em] text-ink">Tercihinizi değiştirme</h2>
            <p className="mt-3">Sayfanın altındaki “Çerez tercihleri” bağlantısından kararınızı istediğiniz zaman değiştirebilirsiniz. Tarayıcı verilerini temizlemeniz halinde site tercihinizi yeniden sorar.</p>
          </section>
          <section>
            <h2 className="text-2xl font-extrabold tracking-[-0.035em] text-ink">Saklama süresi</h2>
            <p className="mt-3">Tercih kaydı siz değiştirene veya tarayıcı depolamasını temizleyene kadar cihazınızda kalır. Harici sağlayıcıların saklama süreleri kendi politikalarına tabidir.</p>
          </section>
        </div>
      </article>
    </>
  );
}
