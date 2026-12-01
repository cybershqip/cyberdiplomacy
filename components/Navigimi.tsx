"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useGjuha } from "@/cd/gjuha";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const lidhjet = [
  { href: "/", emri: { sq: "Pamja Strategjike", en: "Strategic Overview" } },
  { href: "/diplomacia", emri: { sq: "Diplomacia", en: "Diplomacy" } },
  { href: "/marredheniet", emri: { sq: "Marrëdhëniet", en: "Relations" } },
  { href: "/lajme", emri: { sq: "Lajme", en: "News" } },
  { href: "/salla-e-regjise", emri: { sq: "Salla e Regjisë", en: "Control Room" } },
];

export default function Navigimi() {
  const { gj, vendos, t } = useGjuha();
  const p = usePathname().replace(/\/$/, "") || "/";
  return (
    <header className="border-b border-slate-800 bg-[#081520]">
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-4 px-10 py-5">
        <Link href="/" className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${BASE}/logo.svg`} alt="CyberDiplomacy" className="h-11 w-11 object-contain" />
          <div>
            <p className="text-xl font-semibold tracking-wide text-white">CyberDiplomacy</p>
            <p className="text-xs text-slate-400">{t({ sq: "Inteligjencë kibernetike dhe gjeopolitike", en: "Cyber and geopolitical intelligence" })}</p>
          </div>
        </Link>
        <div className="flex flex-wrap items-center gap-6">
          <nav className="flex flex-wrap gap-6 text-sm text-slate-300">
            {lidhjet.map((l) => (
              <Link key={l.href} href={l.href} className={p === l.href ? "text-red-400" : "hover:text-white"}>{t(l.emri)}</Link>
            ))}
          </nav>
          <button type="button" onClick={() => vendos(gj === "sq" ? "en" : "sq")}
            aria-label={gj === "sq" ? "Switch to English" : "Kalo në shqip"}
            className="rounded-md border border-slate-600 px-3 py-1 text-xs font-semibold tracking-wider text-slate-200 hover:border-red-500 hover:text-red-400">
            {gj === "sq" ? "EN" : "SQ"}
          </button>
        </div>
      </div>
    </header>
  );
}
