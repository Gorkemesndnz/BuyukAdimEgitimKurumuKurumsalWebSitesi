"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="tr">
      <body style={{ margin: 0, background: "#e7f7fa", color: "#123d4a", fontFamily: "Arial, Helvetica, sans-serif" }}>
        <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: "24px", textAlign: "center" }}>
          <div style={{ maxWidth: 560 }}>
            <div style={{ width: 72, height: 72, margin: "0 auto", display: "grid", placeItems: "center", borderRadius: 24, background: "#fff", color: "#007a92", fontSize: 34, fontWeight: 800 }}>B</div>
            <p style={{ marginTop: 24, color: "#007a92", fontSize: 12, fontWeight: 800, letterSpacing: ".12em", textTransform: "uppercase" }}>Özel Büyük Adım</p>
            <h1 style={{ margin: "12px 0 0", fontSize: "clamp(2rem, 6vw, 3.5rem)", lineHeight: 1.08 }}>Siteyi yeniden hazırlayalım.</h1>
            <p style={{ margin: "18px auto 0", maxWidth: 480, color: "#37616c", lineHeight: 1.7 }}>Beklenmeyen bir sistem hatası oluştu. Birkaç saniye sonra tekrar deneyebilirsiniz.</p>
            <button type="button" onClick={reset} style={{ marginTop: 28, minHeight: 48, border: 0, borderRadius: 999, background: "#007a92", color: "white", padding: "0 24px", fontWeight: 800, cursor: "pointer" }}>Tekrar dene</button>
          </div>
        </main>
      </body>
    </html>
  );
}
