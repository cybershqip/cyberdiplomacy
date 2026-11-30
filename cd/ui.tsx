import type { CSSProperties, ReactNode } from "react";
export const c = { karte: "#0a1824", kufi: "#1b3445", cyan: "#22d3ee", tekst: "#e6f1f8", zbehte: "#7d93a6" };
export function Faqe({ etiketa, titulli, pershkrimi, children }: { etiketa: string; titulli: string; pershkrimi?: string; children: ReactNode }) {
  return (
    <main style={{ maxWidth: 1140, margin: "0 auto", padding: "32px 24px", color: c.tekst }}>
      <p style={{ color: c.cyan, letterSpacing: 3, fontSize: 11, fontWeight: 700, textTransform: "uppercase" }}>{etiketa}</p>
      <h1 style={{ fontSize: 26, fontWeight: 700, margin: "6px 0" }}>{titulli}</h1>
      {pershkrimi && <p style={{ color: c.zbehte, fontSize: 13 }}>{pershkrimi}</p>}
      <hr style={{ border: 0, borderTop: `1px solid ${c.kufi}`, margin: "24px 0" }} />
      {children}
    </main>
  );
}
export function Karte({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <div style={{ background: c.karte, border: `1px solid ${c.kufi}`, borderRadius: 12, padding: 20, ...style }}>{children}</div>;
}
export function Seksion({ titulli, children }: { titulli: string; children: ReactNode }) {
  return (
    <section style={{ marginBottom: 32 }}>
      <h2 style={{ color: c.cyan, fontSize: 13, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>{titulli}</h2>
      {children}
    </section>
  );
}
export const rrjete: CSSProperties = { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 12 };
