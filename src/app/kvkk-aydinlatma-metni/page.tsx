import type { Metadata } from "next";
import { PageIntro } from "@/components/blocks/page-intro";
import { siteConfig } from "@/data/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "KVKK Aydınlatma Metni",
  description: "İletişim ve geri dönüş taleplerinde işlenen kişisel verilere ilişkin aydınlatma metni.",
  path: "/kvkk-aydinlatma-metni",
});

const sections = [
  {
    title: "Veri sorumlusu",
    body: `${siteConfig.legalName}, iletişim formu üzerinden elde edilen kişisel veriler bakımından veri sorumlusudur. Sorularınız için ${siteConfig.email} adresinden veya ${siteConfig.phoneDisplay} numarasından bize ulaşabilirsiniz.`,
  },
  {
    title: "İşlenen veriler ve amaç",
    body: "Ad soyad, telefon numarası, isteğe bağlı e-posta adresi, tercih edilen aranma saati, iletişim konusu ve mesaj içeriği; talebinizi almak, sizinle iletişime geçmek, randevu ve kurum hizmetleri hakkında bilgi vermek ve iletişim güvenliğini sağlamak amacıyla işlenir.",
  },
  {
    title: "Toplama yöntemi ve hukuki sebep",
    body: "Veriler, web sitesindeki formu sizin doldurmanız yoluyla elektronik ortamda elde edilir. İşleme faaliyeti, talebinizin karşılanması, bir hizmet ilişkisinin kurulması için gerekli adımların atılması ve veri sorumlusunun meşru menfaati kapsamında yürütülür. Açık rızaya dayanan ayrı bir faaliyet söz konusu olduğunda ayrıca ve açık biçimde rızanız istenir.",
  },
  {
    title: "Aktarım ve saklama",
    body: "Verileriniz, yalnızca iletişim talebinin teknik olarak iletilmesi için form altyapısı sağlayıcısı ve yetkili kurum personeliyle, amaçla sınırlı olarak paylaşılabilir. Yasal yükümlülük bulunması halinde yetkili kamu kurumlarına aktarılabilir. Veriler, talebin sonuçlandırılması ve ilgili yasal süreler için gerekli olduğu kadar saklanır.",
  },
  {
    title: "Sağlık verileri hakkında",
    body: "Bu form tanı, rapor, sağlık geçmişi veya özel nitelikli kişisel veri toplamak için tasarlanmamıştır. Mesaj alanına sağlık raporu, tanı belgesi, kimlik numarası veya ayrıntılı sağlık bilgisi yazmayınız. Bu tür bilgiler gerekiyorsa kurumumuz sizinle uygun ve güvenli kanal üzerinden iletişim kuracaktır.",
  },
  {
    title: "Haklarınız",
    body: "KVKK'nın 11. maddesi kapsamında verilerinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme, amacına uygun kullanılıp kullanılmadığını öğrenme, aktarılan üçüncü kişileri bilme, eksik veya yanlış işlenen verilerin düzeltilmesini ve şartları oluştuğunda silinmesini isteme haklarına sahipsiniz. Taleplerinizi veri sorumlusuna yazılı olarak iletebilirsiniz.",
  },
];

export default function KvkkNoticePage() {
  return (
    <>
      <PageIntro eyebrow="Gizlilik" title="KVKK Aydınlatma Metni" description="İletişim formunda paylaştığınız bilgilerin nasıl işlendiğini açık ve anlaşılır biçimde açıklıyoruz." />
      <article className="container-page max-w-4xl py-14 sm:py-20">
        <p className="text-sm font-bold text-ink-soft">Son güncelleme: 15 Temmuz 2026</p>
        <div className="mt-8 grid gap-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-2xl font-extrabold tracking-[-0.035em] text-ink">{section.title}</h2>
              <p className="mt-3 text-base leading-8 text-ink-soft">{section.body}</p>
            </section>
          ))}
        </div>
      </article>
    </>
  );
}
