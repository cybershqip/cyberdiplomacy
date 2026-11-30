import { Faqe, Karte, Seksion, rrjete } from "../../cd/ui";
import { shtetet, organizatat } from "../../cd/diplomacy";
const Lista = ({ l }: { l: { emri: string; flamuri: string }[] }) => (
  <div style={rrjete}>
    {l.map((p) => (
      <Karte key={p.emri} style={{ display: "flex", alignItems: "center", gap: 12, padding: 14 }}>
        <span style={{ fontSize: 26 }}>{p.flamuri}</span><span style={{ fontSize: 14 }}>{p.emri}</span>
      </Karte>
    ))}
  </div>
);
export default function Diplomacia() {
  return (
    <Faqe etiketa="Diplomacia" titulli="Përfaqësitë diplomatike të Shqipërisë" pershkrimi="Shqipëria ka përfaqësi diplomatike në shtetet dhe organizatat ndërkombëtare të mëposhtme.">
      <Seksion titulli={`Shtetet (${shtetet.length})`}><Lista l={shtetet} /></Seksion>
      <Seksion titulli={`Organizatat ndërkombëtare (${organizatat.length})`}><Lista l={organizatat} /></Seksion>
    </Faqe>
  );
}
