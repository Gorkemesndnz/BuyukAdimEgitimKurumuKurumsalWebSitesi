/* eslint-disable @next/next/no-img-element -- ImageResponse requires a native image element for remote Sanity assets. */
import { ImageResponse } from "next/og";
import { getSiteSettings } from "@/sanity/lib/settings";

export const alt = "Özel Büyük Adım Eğitim ve Rehabilitasyon Merkezi";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const settings = await getSiteSettings();
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", padding: 72, color: "white", background: settings.brand.themeColor, fontFamily: "Arial, sans-serif" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div style={{ width: 92, height: 92, borderRadius: 26, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", background: settings.brand.backgroundColor, color: settings.brand.themeColor, fontSize: 52, fontWeight: 800 }}>{settings.brand.brandIcon ? <img src={settings.brand.brandIcon} alt="" width="92" height="92" style={{width: "100%", height: "100%", objectFit: "cover"}} /> : settings.name.replace(/^Özel\s+/i, "").charAt(0)}</div>
          <div style={{ fontSize: 30, color: "#8fe3e8", fontWeight: 700 }}>Eğitim ve Rehabilitasyon Merkezi</div>
        </div>
        <div style={{ maxWidth: 980, fontSize: 76, lineHeight: 1.05, fontWeight: 800 }}>{settings.name}</div>
        <div style={{ maxWidth: 880, fontSize: 34, lineHeight: 1.35, color: "white", opacity: 0.88 }}>{settings.description}</div>
      </div>
    </div>,
    size,
  );
}
