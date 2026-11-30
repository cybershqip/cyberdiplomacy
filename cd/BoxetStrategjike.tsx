import { Karte, c } from "./ui";
import { ncsi } from "./diplomacy";
export default function BoxetStrategjike() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16, marginTop: 16 }}>
      <a href={ncsi.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", color: "inherit" }}>
        <Karte>
          <p style={{ color: c.cyan, fontSize: 11, letterSpacing: 2, fontWeight: 700 }}>FUQIA KIBERNETIKE · NCSI</p>
          <p style={{ fontSize: 44, fontWeight: 800, margin: "6px 0" }}>#{ncsi.renditja}</p>
          <p style={{ color: c.zbehte, fontSize: 13 }}>Indeksi Kombëtar i Sigurisë Kibernetike – {ncsi.pikët} pikë ↗</p>
        </Karte>
      </a>
      <Karte>
        <p style={{ color: c.cyan, fontSize: 11, letterSpacing: 2, fontWeight: 700 }}>SATELITËT SHQIPTARË</p>
        <p style={{ fontSize: 22, fontWeight: 700, margin: "8px 0" }}>🛰️ ALBANIA 1 & ALBANIA 2</p>
        <p style={{ color: c.zbehte, fontSize: 13 }}>Në orbitë që nga janari 2022.</p>
      </Karte>
    </div>
  );
}
