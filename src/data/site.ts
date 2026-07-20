export const siteConfig = {
  name: "Özel Büyük Adım",
  legalName: "Özel Büyük Adım Özel Eğitim ve Rehabilitasyon Merkezi",
  description:
    "Özel eğitim, fizyoterapi ve rehabilitasyon alanlarında aile odaklı destek sunan Özel Büyük Adım Eğitim ve Rehabilitasyon Merkezi.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://buyukadimrehabilitasyon.com",
  phoneDisplay: "(0358) 212 79 99",
  phoneHref: "tel:+903582127999",
  whatsappDisplay: "0533 263 35 05",
  whatsappHref:
    "https://wa.me/905332633505?text=Merhaba%2C%20B%C3%BCy%C3%BCk%20Ad%C4%B1m%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.",
  callbackWhatsappHref:
    "https://wa.me/905332633505?text=Merhaba%2C%20m%C3%BCsait%20oldu%C4%9Funuzda%20beni%20arayabilir%20misiniz%3F",
  email: "ozelbuyukadimrehabilitasyonmer@gmail.com",
  address: "Kirazlıdere Mah. Kadem Sk. No:5, Merkez / Amasya",
  workingHours: "Pazartesi - Cumartesi, 09:00 - 17:00",
  mapsHref:
    "https://www.google.com/maps/dir/?api=1&destination=%C3%96zel%20B%C3%BCy%C3%BCk%20Ad%C4%B1m%20%C3%96zel%20E%C4%9Fitim%20ve%20Rehabilitasyon%20Merkezi%20Kirazl%C4%B1dere%20Mahallesi%20Kadem%20Sokak%20No%3A5%20Merkez%20Amasya",
  mapsEmbedHref:
    "https://www.google.com/maps?q=%C3%96zel%20B%C3%BCy%C3%BCk%20Ad%C4%B1m%20%C3%96zel%20E%C4%9Fitim%20ve%20Rehabilitasyon%20Merkezi%20Kirazl%C4%B1dere%20Mahallesi%20Kadem%20Sokak%20No%3A5%20Merkez%20Amasya&output=embed",
  founder: "Said Süheyl Ermiş",
  founderTitle: "Kurucu Fizyoterapist",
  founderQuote:
    "Her bireyin güçlü yönlerini fark ederek, ailelerle birlikte ilerliyoruz.",
  instagram: "https://www.instagram.com/ozelbuyukadimrehabilitasyon/",
  instagramDisplay: "@ozelbuyukadimrehabilitasyon",
} as const;

export const navigation = [
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/hizmetler", label: "Hizmetler" },
  { href: "/kadromuz", label: "Kadromuz" },
  { href: "/blog", label: "Blog" },
  { href: "/galeri", label: "Galeri" },
  { href: "/iletisim", label: "İletişim" },
] as const;
