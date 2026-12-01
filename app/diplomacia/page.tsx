"use client";
import { Faqe, Karte, Seksion, rrjete } from "../../cd/ui";
import { shtetet, organizatat, type Perfaqesi } from "../../cd/diplomacy";
import { useGjuha } from "../../cd/gjuha";

export default function Diplomacia() {
  const { gj, t } = useGjuha();
  const lista = (l: Perfaqesi[]) => (
    <div style={rrjete}>
      {[...l].sort((a, b) => t(a.emri).localeCompare(t(b.emri), gj)).map((p) => (
        <Karte key={p.emri.sq} style={{ display: "flex", alignItems: "center", gap: 12, padding: 14 }}>
          <span style={{ fontSize: 26 }}>{p.flamuri}</span><span style={{ fontSize: 14 }}>{t(p.emri)}</span>
        </Karte>
      ))}
    </div>
  );
  return (
    <Faqe etiketa={t({ sq: "Diplomacia", en: "Diplomacy" })} titulli={t({ sq: "Përfaqësitë diplomatike të Shqipërisë", en: "Albania's diplomatic missions" })}
      pershkrimi={t({ sq: "Shqipëria ka përfaqësi diplomatike në shtetet dhe organizatat ndërkombëtare të mëposhtme.", en: "Albania has diplomatic missions in the following countries and international organisations." })}>
      <Seksion titulli={`${t({ sq: "Shtetet", en: "Countries" })} (${shtetet.length})`}>{lista(shtetet)}</Seksion>
      <Seksion titulli={`${t({ sq: "Organizatat ndërkombëtare", en: "International organisations" })} (${organizatat.length})`}>{lista(organizatat)}</Seksion>
    </Faqe>
  );
}
