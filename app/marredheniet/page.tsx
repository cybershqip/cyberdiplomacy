"use client";
import { Faqe, Karte, Seksion, rrjete, c } from "../../cd/ui";
import { useGjuha } from "../../cd/gjuha";

const partneret = [
  { f: "🇪🇺", e: { sq: "Bashkimi Evropian", en: "European Union" }, p: { sq: "Vend kandidat për anëtarësim", en: "Candidate country for membership" } },
  { f: "🇮🇹", e: { sq: "Italia", en: "Italy" }, p: { sq: "Partner strategjik dhe tregtar", en: "Strategic and trade partner" } },
  { f: "🇹🇷", e: { sq: "Turqia", en: "Türkiye" }, p: { sq: "Bashkëpunim ushtarak – Baza Detare e Pashalimanit", en: "Military cooperation – Pashaliman Naval Base" } },
  { f: "🇺🇸", e: { sq: "Shtetet e Bashkuara të Amerikës", en: "United States" }, p: { sq: "Aleat strategjik", en: "Strategic ally" } },
  { f: "🇮🇱", e: { sq: "Izraeli", en: "Israel" }, p: { sq: "Partner strategjik, veçanërisht në fushën e sigurisë kibernetike", en: "Strategic partner, especially in cybersecurity" } },
  { f: "🇦🇪", e: { sq: "Emiratet e Bashkuara Arabe", en: "United Arab Emirates" }, p: { sq: "Projekti Durrës Yachts & Marina dhe interkonektori energjetik me Italinë", en: "Durrës Yachts & Marina project and the power interconnector with Italy" } },
];

export default function Marredheniet() {
  const { t } = useGjuha();
  const vogel = { color: c.zbehte, fontSize: 13 };
  return (
    <Faqe etiketa={t({ sq: "Marrëdhëniet", en: "Relations" })} titulli={t({ sq: "Marrëdhëniet ndërkombëtare", en: "International relations" })}
      pershkrimi={t({ sq: "Aleancat, partneritetet strategjike dhe kërcënimet.", en: "Alliances, strategic partnerships and threats." })}>
      <Seksion titulli="NATO">
        <Karte style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ fontSize: 32 }}>🇦🇱</span>
          <div><b>{t({ sq: "Anëtare e NATO-s", en: "NATO member" })}</b><p style={vogel}>{t({ sq: "Që nga 1 prilli 2009.", en: "Since 1 April 2009." })}</p></div>
        </Karte>
      </Seksion>
      <Seksion titulli={t({ sq: "Partnerët strategjikë", en: "Strategic partners" })}>
        <div style={rrjete}>
          {partneret.map((x) => (
            <Karte key={x.e.sq}><span style={{ fontSize: 28 }}>{x.f}</span><p style={{ fontWeight: 600, marginTop: 8 }}>{t(x.e)}</p><p style={vogel}>{t(x.p)}</p></Karte>
          ))}
        </div>
      </Seksion>
      <Seksion titulli={t({ sq: "Aleanca rajonale e mbrojtjes", en: "Regional defence alliance" })}>
        <Karte>
          <span style={{ fontSize: 28 }}>🇦🇱 🇭🇷 🇽🇰</span>
          <p style={{ fontWeight: 600, marginTop: 8 }}>{t({ sq: "Deklarata e Përbashkët për Bashkëpunimin në Mbrojtje", en: "Joint Declaration on Defence Cooperation" })}</p>
          <p style={vogel}>{t({ sq: "Shqipëri, Kroaci dhe Kosovë – nënshkruar në Tiranë më 18 mars 2025, për forcimin e bashkëpunimit ushtarak dhe të sigurisë në rajon.", en: "Albania, Croatia and Kosovo – signed in Tirana on 18 March 2025 to strengthen military and security cooperation in the region." })}</p>
        </Karte>
      </Seksion>
      <Seksion titulli={t({ sq: "Mbrojtja kibernetike", en: "Cyber defence" })}>
        <div style={rrjete}>
          <Karte>
            <b>{t({ sq: "Anëtare e NATO CCDCOE", en: "Member of NATO CCDCOE" })}</b>
            <p style={vogel}>{t({ sq: "Qendra e Ekselencës për Mbrojtjen Kibernetike e NATO-s, Talin.", en: "NATO Cooperative Cyber Defence Centre of Excellence, Tallinn." })}</p>
          </Karte>
          <Karte>
            <b>{t({ sq: "Bashkëpunim me ENISA", en: "Cooperation with ENISA" })}</b>
            <p style={vogel}>{t({ sq: "Agjencia e BE-së për Sigurinë Kibernetike. Në kuadër të procesit të anëtarësimit në BE, AKSK bashkëpunon me ENISA-n për ngritjen e kapaciteteve, pjesëmarrjen në European Cybersecurity Challenge (ECSC) dhe përafrimin me direktivën NIS2.", en: "EU Agency for Cybersecurity. As part of Albania's EU accession process, AKSK works with ENISA on capacity building, participation in the European Cybersecurity Challenge (ECSC) and alignment with the NIS2 directive." })}</p>
          </Karte>
        </div>
      </Seksion>
      <Seksion titulli={t({ sq: "Marrëdhënie armiqësore", en: "Hostile relations" })}>
        <Karte style={{ borderColor: "#7f1d1d" }}>
          <span style={{ fontSize: 28 }}>🇮🇷</span><p style={{ fontWeight: 600, marginTop: 8 }}>{t({ sq: "Irani", en: "Iran" })}</p>
          <p style={vogel}>{t({ sq: "Në shtator 2022 Shqipëria ndërpreu marrëdhëniet diplomatike me Iranin, pas sulmeve kibernetike ndaj institucioneve shqiptare, të atribuuara grupit Homeland Justice.", en: "In September 2022 Albania severed diplomatic relations with Iran following cyberattacks on Albanian institutions attributed to the Homeland Justice group." })}</p>
        </Karte>
      </Seksion>
    </Faqe>
  );
}
