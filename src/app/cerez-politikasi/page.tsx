import type { Metadata } from "next";
import { PageIntro } from "@/components/blocks/page-intro";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Çerez Politikası",
  description: "Web sitesindeki gerekli yerel depolama ve harici içerik tercihleri hakkında bilgi.",
  path: "/cerez-politikasi",
});

const updatedAt = "22 Temmuz 2026";

export default function CookiePolicyPage() {
  return (
    <>
      <PageIntro title="Çerez Politikası" description="Tarayıcınızda hangi tercihleri sakladığımızı ve harici içeriklerin ne zaman çalıştığını açıklarız." />
      <article className="container-page max-w-4xl py-14 sm:py-20">
        <p className="text-sm font-bold text-ink-soft">Son güncelleme: {updatedAt}</p>
        <div className="body-text mt-8 grid gap-10 text-ink-soft">
          <section>
            <h2 className="heading-subsection text-ink">1. Çerez, yerel depolama ve kapsam</h2>
            <p className="mt-3">Çerezler, bir internet sitesinin tarayıcınıza bıraktığı küçük metin dosyalarıdır. Bu sitede analitik, reklam, profil çıkarma veya davranışsal takip amacıyla çerez kullanmıyoruz. Harici içerik tercihiniz için tarayıcınızın yerel depolamasında bir kayıt tutuyoruz; bu kayıt bir HTTP çerezi değildir ancak benzer şekilde cihazınızdaki tercihi hatırlar.</p>
          </section>

          <section>
            <h2 className="heading-subsection text-ink">2. Kullandığımız gerekli tercih kaydı</h2>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[34rem] border-collapse text-left text-sm leading-6">
                <thead><tr className="border-b border-line text-ink"><th className="px-3 py-3 font-extrabold">Ad</th><th className="px-3 py-3 font-extrabold">Tür / taraf</th><th className="px-3 py-3 font-extrabold">Amaç ve süre</th></tr></thead>
                <tbody><tr><td className="px-3 py-3 font-mono text-xs text-ink">buyuk-adim-cookie-preferences-v1</td><td className="px-3 py-3">Yerel depolama / birinci taraf</td><td className="px-3 py-3">Google Haritalar ve YouTube&apos;un yüklenmesine ilişkin kararınızı hatırlamak için kullanılır. Kararınızı değiştirene veya tarayıcı verisini temizleyene kadar cihazınızda kalır.</td></tr></tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="heading-subsection text-ink">3. Harici içerikler ve üçüncü taraflar</h2>
            <p className="mt-3">Google Haritalar ve YouTube varsayılan olarak yüklenmez. “Harici içerikleri etkinleştir” seçeneğini kullandığınızda cihazınız ilgili sağlayıcının sunucularına bağlanır. Bu aşamada IP adresiniz, tarayıcı/cihaz bilgileriniz ve sağlayıcının kendi çerezleri ilgili sağlayıcı tarafından kendi politikalarına göre işlenebilir. Bu işlemden önce bir harita veya video iframe&apos;i oluşturmayız.</p>
            <p className="mt-3">İletişim formunu otomatik ve kötüye kullanım amaçlı gönderimlerden korumak için Cloudflare Turnstile kullanılır. Bu güvenlik kontrolü yalnız iletişim sayfasında çalışır ve formun güvenli biçimde sunulması için gerekli kabul edilir. Turnstile çalışırken IP adresi, tarayıcı ve cihaz güvenliği sinyalleri Cloudflare tarafından kendi politikaları kapsamında işlenebilir. Form isteklerini sınırlamak için kullanılan Upstash Redis&apos;te ham IP adresi veya form içeriği saklanmaz; IP adresinden sunucu sırrıyla üretilmiş geri döndürülemez özet ve kısa süreli sayaçlar tutulur.</p>
          </section>

          <section>
            <h2 className="heading-subsection text-ink">4. Tercihlerinizi yönetme</h2>
            <p className="mt-3">Sayfanın altındaki “Çerez tercihleri” bağlantısından harici içerik kararınızı dilediğiniz zaman değiştirebilirsiniz. Tercihinizi geri çektiğinizde yeni harici içerikler yüklenmez; üçüncü taraf sağlayıcının daha önce kendi alanında yerleştirdiği çerez veya kayıtlar için o sağlayıcının ayarlarını kullanmanız gerekir.</p>
          </section>

          <section>
            <h2 className="heading-subsection text-ink">5. Aydınlatma ve güncellemeler</h2>
            <p className="mt-3">Gerekli tercih kaydı, talep ettiğiniz tercih yönetimi hizmetinin çalışması için kullanılır. Harici içerikler ise açık, olumlu eyleminizden sonra etkinleşir. Yeni bir takip, analitik veya reklam teknolojisi eklenirse bu politika ve tercih paneli, teknoloji çalıştırılmadan önce güncellenir.</p>
          </section>
        </div>
      </article>
    </>
  );
}
