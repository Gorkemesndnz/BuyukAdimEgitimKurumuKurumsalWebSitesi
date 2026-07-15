import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Özel Büyük Adım Eğitim ve Rehabilitasyon Merkezi",
    short_name: "Büyük Adım",
    description: "Özel eğitim, fizyoterapi ve rehabilitasyon alanlarında aile odaklı destek.",
    start_url: "/",
    display: "standalone",
    background_color: "#fbfdfd",
    theme_color: "#007a92",
    lang: "tr",
    icons: [{ src: "/icon", sizes: "64x64", type: "image/png" }],
  };
}
