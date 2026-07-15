import { ImageResponse } from "next/og";

export const alt = "Özel Büyük Adım Eğitim ve Rehabilitasyon Merkezi";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", padding: 72, color: "white", background: "#005e73", fontFamily: "Arial, sans-serif" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div style={{ width: 92, height: 92, borderRadius: 26, display: "flex", alignItems: "center", justifyContent: "center", background: "#e7f7fa", color: "#007a92", fontSize: 52, fontWeight: 800 }}>B</div>
          <div style={{ fontSize: 30, color: "#8fe3e8", fontWeight: 700 }}>Eğitim ve Rehabilitasyon Merkezi</div>
        </div>
        <div style={{ maxWidth: 980, fontSize: 76, lineHeight: 1.05, fontWeight: 800 }}>Özel Büyük Adım</div>
        <div style={{ maxWidth: 880, fontSize: 34, lineHeight: 1.35, color: "#dff8fa" }}>Bireye özel hedefler, aileyle açık iletişim ve güvenli bir gelişim ortamı.</div>
      </div>
    </div>,
    size,
  );
}
