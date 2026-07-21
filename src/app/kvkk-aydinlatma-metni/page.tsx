import type { Metadata } from "next";
import { PageIntro } from "@/components/blocks/page-intro";
import { createPageMetadata } from "@/lib/metadata";
import { getSiteSettings } from "@/sanity/lib/settings";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteSettings();
  return createPageMetadata({title: "KVKK Aydınlatma Metni", description: "İletişim ve geri dönüş taleplerinde işlenen kişisel verilere ilişkin aydınlatma metni.", path: "/kvkk-aydinlatma-metni", site});
}

const updatedAt = "22 Temmuz 2026";

export default async function KvkkNoticePage() {
  const site = await getSiteSettings();
  return (
    <>
      <PageIntro title="KVKK Aydınlatma Metni" description="İletişim formunda paylaştığınız verilerin hangi amaçla işlendiğini ve haklarınızı açıklarız." />
      <article className="container-page max-w-4xl py-14 sm:py-20">
        <p className="text-sm font-bold text-ink-soft">Son güncelleme: {updatedAt}</p>
        <div className="mt-8 grid gap-10">
          <section>
            <h2 className="heading-subsection text-ink">1. Veri sorumlusu ve iletişim</h2>
            <p className="body-text mt-3 text-ink-soft"><strong className="text-ink">{site.legalName}</strong>, web sitesi iletişim formu kapsamındaki kişisel veriler bakımından veri sorumlusudur. Adresimiz {site.address}; iletişim kanallarımız {site.email || "e-posta"} ve {site.phoneDisplay || "telefon"} üzerinden sunulur.</p>
          </section>

          <section>
            <h2 className="heading-subsection text-ink">2. İşlenen veri kategorileri ve amaçları</h2>
            <div className="body-text mt-3 overflow-x-auto text-ink-soft">
              <table className="w-full min-w-[34rem] border-collapse text-left text-sm leading-6">
                <thead><tr className="border-b border-line text-ink"><th className="px-3 py-3 font-extrabold">Veri kategorisi</th><th className="px-3 py-3 font-extrabold">Örnek veriler</th><th className="px-3 py-3 font-extrabold">Amaç</th></tr></thead>
                <tbody>
                  <tr className="border-b border-line"><td className="px-3 py-3 font-bold text-ink">Kimlik ve iletişim</td><td className="px-3 py-3">Ad soyad, telefon, isteğe bağlı e-posta</td><td className="px-3 py-3">Talebinizi almak ve sizinle geri dönüş için iletişim kurmak</td></tr>
                  <tr className="border-b border-line"><td className="px-3 py-3 font-bold text-ink">Talep bilgisi</td><td className="px-3 py-3">Aranma saati, konu, isteğe bağlı mesaj</td><td className="px-3 py-3">Talebinizi uygun birim tarafından değerlendirmek ve yanıtlamak</td></tr>
                  <tr><td className="px-3 py-3 font-bold text-ink">İşlem güvenliği</td><td className="px-3 py-3">Güvenlik doğrulama sonucu, istek zamanı, anonimleştirilmiş IP özeti ve teknik hata kaydı</td><td className="px-3 py-3">Otomatik gönderimleri sınırlamak, tekrarları önlemek ve hizmetin güvenliğini korumak</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="heading-subsection text-ink">3. Toplama yöntemi ve hukuki sebep</h2>
            <p className="body-text mt-3 text-ink-soft">Verileriniz, iletişim formunu doldurmanızla elektronik ortamda toplanır. İşleme; talebiniz üzerine sözleşme öncesi adımların atılması veya iletişim talebinizin değerlendirilmesi için gerekli olması, temel hak ve özgürlüklerinize zarar vermemek kaydıyla meşru menfaatimiz ve kanuni yükümlülüklerimizin yerine getirilmesi hukuki sebeplerine dayanır. Aydınlatma metnini okuduğunuza ilişkin kutucuk, açık rıza değil; bilgilendirmenin yapıldığını teyit eder.</p>
          </section>

          <section>
            <h2 className="heading-subsection text-ink">4. Alıcı grupları ve aktarım</h2>
            <p className="body-text mt-3 text-ink-soft">Verileriniz; talebinize yanıt vermekle yetkili kurum personeline, bilgi teknolojileri/hosting sağlayıcısı Vercel&apos;e, bot doğrulama sağlayıcısı Cloudflare&apos;a, hız sınırlama sağlayıcısı Upstash&apos;a ve form iletim hizmeti sağlayıcısı Web3Forms&apos;a yalnızca hizmetin sağlanması, güvenliği ve talebinizin iletilmesi amaçlarıyla aktarılabilir. Upstash&apos;a form alanları ve ham IP adresi gönderilmez. Yetkili kamu kurum ve kuruluşlarına yapılacak aktarımlar, ilgili mevzuatın zorunlu kıldığı hâllerle sınırlıdır.</p>
            <p className="body-text mt-3 text-ink-soft">Web3Forms altyapısının yurt dışındaki sunucular veya alt işleyenler üzerinden çalışması ihtimali nedeniyle, yurt dışı aktarımı söz konusu olduğunda 6698 sayılı Kanun&apos;un 9. maddesindeki şartların sağlanması veri sorumlusunun sorumluluğundadır. Bu metin tek başına yurt dışı aktarımı için açık rıza veya uygun güvence yerine geçmez.</p>
          </section>

          <section>
            <h2 className="heading-subsection text-ink">5. Saklama süresi ve özel nitelikli veriler</h2>
            <p className="body-text mt-3 text-ink-soft">İletişim talebine ilişkin kayıtlar, talebin sonuçlanmasından itibaren en fazla 12 ay; uyuşmazlık veya kanuni saklama zorunluluğu varsa ilgili süre boyunca saklanır ve süre sonunda silinir, yok edilir veya anonim hâle getirilir. Form; tanı, rapor, sağlık geçmişi, T.C. kimlik numarası ya da başka özel nitelikli kişisel veri toplamak için tasarlanmamıştır. Mesaj alanına bu bilgileri yazmayın.</p>
          </section>

          <section>
            <h2 className="heading-subsection text-ink">6. Haklarınız ve başvuru</h2>
            <p className="body-text mt-3 text-ink-soft">KVKK&apos;nın 11. maddesi kapsamında verilerinizin işlenip işlenmediğini öğrenme, bilgi talep etme, işleme amacını ve aktarılan kişi gruplarını öğrenme, düzeltme, silme/yok etme isteme, otomatik sistem analizine itiraz etme ve zararın giderilmesini talep etme haklarına sahipsiniz. Başvurunuzu kimliğinizi doğrulayacak bilgi ve talebinizle birlikte {site.address} adresine yazılı olarak{site.email ? <> veya {site.email} adresine</> : null} iletebilirsiniz. Başvurular, niteliğine göre en geç 30 gün içinde sonuçlandırılır.</p>
          </section>
        </div>
      </article>
    </>
  );
}
