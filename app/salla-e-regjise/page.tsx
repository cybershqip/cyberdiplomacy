import { Faqe, Karte, c } from "../../cd/ui";
export default function SallaERegjise() {
  return (
    <Faqe etiketa="Salla e Regjisë" titulli="Salla e Regjisë">
      <Karte style={{ textAlign: "center", padding: 80 }}>
        <p style={{ color: c.cyan, fontSize: 28, fontWeight: 700, letterSpacing: 6 }}>SË SHPEJTI</p>
      </Karte>
    </Faqe>
  );
}
