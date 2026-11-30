"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const lidhjet = [
  { href: "/", emri: "Pamja Strategjike" },
  { href: "/diplomacia", emri: "Diplomacia" },
  { href: "/marredheniet", emri: "Marrëdhëniet" },
  { href: "/lajme", emri: "Lajme" },
  { href: "/salla-e-regjise", emri: "Salla e Regjisë" },
];

export default function Navigimi() {
  const p = usePathname();
  return (
    <header className="border-b border-slate-800 bg-[#081520]">
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-4 px-10 py-5">
        <Link href="/">
          <h1 className="text-xl font-semibold tracking-wide">CyberDiplomacy</h1>
          <p className="text-xs text-slate-500">Inteligjencë kibernetike dhe gjeopolitike</p>
        </Link>
        <nav className="flex flex-wrap gap-6 text-sm text-slate-400">
          {lidhjet.map((l) => (
            <Link key={l.href} href={l.href} className={p === l.href ? "text-cyan-400" : "hover:text-slate-200"}>
              {l.emri}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
