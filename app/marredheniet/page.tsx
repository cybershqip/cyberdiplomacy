import { Faqe, Karte, Seksion, rrjete, c } from "../../cd/ui";
const partneret = [
  { f: "🇪🇺", e: "Bashkimi Evropian", p: "Vend kandidat për anëtarësim" },
  { f: "🇮🇹", e: "Italia", p: "Partner strategjik dhe tregtar" },
  { f: "🇹🇷", e: "Turqia", p: "Bashkëpunim ushtarak – Baza Detare e Pashalimanit" },
  { f: "🇺🇸", e: "Shtetet e Bashkuara të Amerikës", p: "Aleat strategjik" },
  { f: "🇮🇱", e: "Izraeli", p: "Partner strategjik, veçanërisht në fushën e sigurisë kibernetike" },
  { f: "🇦🇪", e: "Emiratet e Bashkuara Arabe", p: "Projekti Durrës Yachts & Marina" },
];
export default function Marredheniet() {
  return (
    <Faqe etiketa="Marrëdhëniet" titulli="Marrëdhëniet ndërkombëtare" pershkrimi="Aleancat, partneritetet strategjike dhe kërcënimet.">
      <Seksion titulli="NATO">
        <Karte style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ fontSize: 32 }}>🇦🇱</span>
          <div><b>Anëtare e NATO-s</b><p style={{ color: c.zbehte, fontSize: 13 }}>Që nga 1 prilli 2009.</p></div>
        </Karte>
      </Seksion>
      <Seksion titulli="Partnerët strategjikë">
        <div style={rrjete}>
          {partneret.map((x) => (
            <Karte key={x.e}><span style={{ fontSize: 28 }}>{x.f}</span><p style={{ fontWeight: 600, marginTop: 8 }}>{x.e}</p><p style={{ color: c.zbehte, fontSize: 13 }}>{x.p}</p></Karte>
          ))}
        </div>
      </Seksion>
      <Seksion titulli="Aleanca rajonale e mbrojtjes">
        <Karte>
          <span style={{ fontSize: 28 }}>🇦🇱 🇭🇷 🇽🇰</span>
          <p style={{ fontWeight: 600, marginTop: 8 }}>Deklarata e Përbashkët për Bashkëpunimin në Mbrojtje</p>
          <p style={{ color: c.zbehte, fontSize: 13 }}>Shqipëri, Kroaci dhe Kosovë – nënshkruar në Tiranë më 18 mars 2025, për forcimin e bashkëpunimit ushtarak dhe të sigurisë në rajon.</p>
        </Karte>
      </Seksion>
      <Seksion titulli="Mbrojtja kibernetike">
        <Karte><b>Anëtare e NATO CCDCOE</b><p style={{ color: c.zbehte, fontSize: 13 }}>Qendra e Ekselencës për Mbrojtjen Kibernetike e NATO-s, Talin.</p></Karte>
      </Seksion>
      <Seksion titulli="Marrëdhënie armiqësore">
        <Karte style={{ borderColor: "#7f1d1d" }}>
          <span style={{ fontSize: 28 }}>🇮🇷</span><p style={{ fontWeight: 600, marginTop: 8 }}>Irani</p>
          <p style={{ color: c.zbehte, fontSize: 13 }}>Në shtator 2022 Shqipëria ndërpreu marrëdhëniet diplomatike me Iranin, pas sulmeve kibernetike ndaj institucioneve shqiptare, të atribuuara grupit Homeland Justice.</p>
        </Karte>
      </Seksion>
    </Faqe>
  );
}
