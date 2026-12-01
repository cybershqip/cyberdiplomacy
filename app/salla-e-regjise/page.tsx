"use client";
import { Faqe, Karte, c } from "../../cd/ui";
import { useGjuha } from "../../cd/gjuha";

export default function SallaERegjise() {
  const { t } = useGjuha();
  const emri = t({ sq: "Salla e Regjisë", en: "Control Room" });
  return (
    <Faqe etiketa={emri} titulli={emri}>
      <Karte style={{ textAlign: "center", padding: 80 }}>
        <p style={{ color: c.cyan, fontSize: 28, fontWeight: 700, letterSpacing: 6 }}>{t({ sq: "SË SHPEJTI", en: "COMING SOON" })}</p>
      </Karte>
    </Faqe>
  );
}
