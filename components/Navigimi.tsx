"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const lidhjet = [
  { href: "/", emri: "Pamja Strategjike" },
  { href: "/diplomacia", emri: "Diplomacia" },
  { href: "/marredheniet", emri: "Marrëdhëniet" },
  { href: "/lajme", emri: "Lajme" },
  { href: "/salla-e-regjise", emri: "Salla e Regjisë" },
];

export default function Navigimi() {
  const p = usePathname().replace(/\/$/, "") || "/";
  return (
    <header className="border-b border-slate-800 bg-[#081520]">
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-4 px-10 py-5">
        <Link href="/" className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${BASE}/logo.svg`} alt="CyberDiplomacy" className="h-11 w-11 object-contain" />
          <div>
            <p className="text-xl font-semibold tracking-wide text-white">CyberDiplomacy</p>
            <p className="text-xs text-slate-400">Inteligjencë kibernetike dhe gjeopolitike</p>
          </div>
        </Link>
        <nav className="flex flex-wrap gap-6 text-sm text-slate-300">
          {lidhjet.map((l) => (
            <Link key={l.href} href={l.href} className={p === l.href ? "text-red-400" : "hover:text-white"}>{l.emri}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
