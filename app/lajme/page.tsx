import { Faqe, Karte, rrjete, c } from "../../cd/ui";
const TELEGRAM = "https://t.me/KANALI_YNE";
const lidhjet = [
  { e: "Telegram – CyberDiplomacy", p: "Na ndiqni për lajmet më të fundit", u: TELEGRAM },
  { e: "AKSK", p: "Autoriteti Kombëtar për Sigurinë Kibernetike – njoftimet zyrtare", u: "https://aksk.gov.al/lajme/" },
  { e: "SHISH", p: "Shërbimi Informativ Shtetëror – njoftimet zyrtare", u: "https://shish.gov.al/media" },
];
export default function Lajme() {
  return (
    <Faqe etiketa="Lajme" titulli="Lajme dhe njoftime" pershkrimi="Burimet zyrtare dhe kanali ynë.">
      <div style={rrjete}>
        {lidhjet.map((l) => (
          <a key={l.e} href={l.u} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", color: "inherit" }}>
            <Karte><p style={{ fontWeight: 600, color: c.cyan }}>{l.e} ↗</p><p style={{ color: c.zbehte, fontSize: 13, marginTop: 6 }}>{l.p}</p></Karte>
          </a>
        ))}
      </div>
    </Faqe>
  );
}
