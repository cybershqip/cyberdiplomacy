"use client";
import { Faqe, Karte, rrjete, c } from "../../cd/ui";
import { useGjuha } from "../../cd/gjuha";

const TELEGRAM = "https://t.me/KANALI_YNE";

export default function Lajme() {
  const { t } = useGjuha();
  const lidhjet = [
    { e: "Telegram – CyberDiplomacy", p: { sq: "Na ndiqni për lajmet më të fundit", en: "Follow us for the latest news" }, u: TELEGRAM },
    { e: "AKSK", p: { sq: "Autoriteti Kombëtar për Sigurinë Kibernetike – njoftimet zyrtare", en: "National Cyber Security Authority – official news" }, u: "https://aksk.gov.al/lajme/" },
    { e: "SHISH", p: { sq: "Shërbimi Informativ Shtetëror – njoftimet zyrtare", en: "State Intelligence Service – official news" }, u: "https://shish.gov.al/media" },
  ];
  return (
    <Faqe etiketa={t({ sq: "Lajme", en: "News" })} titulli={t({ sq: "Lajme dhe njoftime", en: "News and announcements" })}
      pershkrimi={t({ sq: "Burimet zyrtare dhe kanali ynë.", en: "Official sources and our channel." })}>
      <div style={rrjete}>
        {lidhjet.map((l) => (
          <a key={l.e} href={l.u} target="_blank" rel="noopener noreferrer">
            <Karte><p style={{ fontWeight: 600, color: c.cyan }}>{l.e} ↗</p><p style={{ color: c.zbehte, fontSize: 13, marginTop: 6 }}>{t(l.p)}</p></Karte>
          </a>
        ))}
      </div>
    </Faqe>
  );
}
