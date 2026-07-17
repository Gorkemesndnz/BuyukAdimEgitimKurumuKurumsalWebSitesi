# Kullanıcı Akışı ve İletişim Dönüşümü

Bu belge, ziyaretçinin içerik keşfinden kurumla iletişime geçmesine kadar izleyebileceği ana yolları ve geri dönüş davranışlarını tanımlar.

```mermaid
flowchart LR
    Home["Ana Sayfa"] --> Services["Hizmetler"]
    Home --> Blog["Blog / Aile Rehberi"]
    Services --> ServiceDetail["Hizmet Detayı"]
    Blog --> Article["Blog Yazısı"]
    Article --> Related["İlgili Yazılar"]
    Article --> SmartBack["Akıllı Geri"]
    ServiceDetail --> SmartBack
    SmartBack --> Previous["Önceki İç Sayfa"]
    SmartBack --> Fallback["Liste Sayfası"]
    Article --> Contact["Telefon / WhatsApp / İletişim"]
    ServiceDetail --> Contact
    Home --> Contact
    GlobalNav["Header / Footer / Mobil Hızlı Bar"] --> Contact
```

## Davranış kuralları

- **Akıllı geri:** Site içindeki bir sayfadan detaya gelindiyse gerçek önceki sayfaya döner. Doğrudan veya harici girişte blog için `/blog`, hizmet için `/hizmetler` kullanılır.
- **Tarayıcı hareketleri:** Cihazın yerel geri kaydırması destekleniyorsa çalışmaya devam eder. Site özel bir yatay kaydırma hareketi tanımlamaz.
- **Mobil menü:** X, arka plan, Escape, bağlantı seçimi veya route değişimiyle kapanır. Açıkken sayfa kaydırılmaz ve klavye odağı menü içinde kalır.
- **CTA anlamları:** “Hemen Arayın” her ekranda telefon aramasını, “WhatsApp” WhatsApp görüşmesini, “İletişim” ise iletişim sayfasını açar.
- **Hero hareketi:** Slaytlar otomatik ilerler; kullanıcı duraklatabilir. Klavye odağı hero içindeyken, masaüstünde imleç hero üzerindeyken, sekme görünmezken veya azaltılmış hareket tercihinde otomatik ilerleme durur.

## Dönüşüm önceliği

1. Mobilde sabit hızlı iletişim çubuğu her ana akıştan telefon, WhatsApp ve yol tarifine erişim verir.
2. Blog ve hizmet detaylarının sonunda bağlama uygun iletişim çağrısı bulunur.
3. Kullanıcı iletişime hazır değilse ilgili içeriklere veya geldiği sayfaya kayıpsız dönebilir.
