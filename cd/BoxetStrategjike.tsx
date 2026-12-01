"use client";
import { Karte, c } from "./ui";
import { ncsi } from "./diplomacy";
import { useGjuha } from "./gjuha";

export default function BoxetStrategjike() {
  const { t } = useGjuha();
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16, marginTop: 16 }}>
      <a href={ncsi.url} target="_blank" rel="noopener noreferrer">
        <Karte>
          <p style={{ color: c.cyan, fontSize: 11, letterSpacing: 2, fontWeight: 700 }}>{t({ sq: "FUQIA KIBERNETIKE · NCSI", en: "CYBER POWER · NCSI" })}</p>
          <p style={{ fontSize: 44, fontWeight: 800, margin: "6px 0", color: c.tekst }}>#{ncsi.renditja}</p>
          <p style={{ color: c.zbehte, fontSize: 13 }}>
            {t({ sq: `Indeksi Kombëtar i Sigurisë Kibernetike – ${ncsi.piket} pikë ↗`, en: `National Cyber Security Index – ${ncsi.piket} points ↗` })}
          </p>
        </Karte>
      </a>
      <Karte>
        <p style={{ color: c.cyan, fontSize: 11, letterSpacing: 2, fontWeight: 700 }}>{t({ sq: "SATELITËT SHQIPTARË", en: "ALBANIAN SATELLITES" })}</p>
        <p style={{ fontSize: 22, fontWeight: 700, margin: "8px 0", color: c.tekst }}>🛰️ ALBANIA 1 & ALBANIA 2</p>
        <p style={{ color: c.zbehte, fontSize: 13 }}>{t({ sq: "Në orbitë që nga janari 2022.", en: "In orbit since January 2022." })}</p>
      </Karte>
    </div>
  );
}
