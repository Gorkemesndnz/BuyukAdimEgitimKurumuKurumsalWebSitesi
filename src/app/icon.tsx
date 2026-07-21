/* eslint-disable @next/next/no-img-element -- ImageResponse requires a native image element for remote Sanity assets. */
import { ImageResponse } from "next/og";
import { getSiteSettings } from "@/sanity/lib/settings";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default async function Icon() {
  const settings = await getSiteSettings();
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 16, overflow: "hidden", background: settings.brand.themeColor, color: "white", fontSize: 38, fontWeight: 800 }}>
      {settings.brand.brandIcon ? <img src={settings.brand.brandIcon} alt="" width="64" height="64" style={{width: "100%", height: "100%", objectFit: "cover"}} /> : settings.name.replace(/^Özel\s+/i, "").charAt(0).toLocaleUpperCase("tr-TR")}
    </div>,
    size,
  );
}
