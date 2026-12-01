"use client";
import { useGjuha } from "@/cd/gjuha";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function Fundi() {
  const { t } = useGjuha();
  return (
    <footer className="mt-12 border-t border-slate-800 bg-[#081520]">
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-3 px-10 py-6 text-xs text-slate-400">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${BASE}/logo.svg`} alt="" className="h-7 w-7 object-contain" />
          <span>© {new Date().getFullYear()} CyberShqip. {t({ sq: "Të gjitha të drejtat e rezervuara.", en: "All rights reserved." })}</span>
        </div>
        <span>{t({ sq: "Burime të hapura (OSINT) · Projekt i pavarur", en: "Open sources (OSINT) · Independent project" })}</span>
      </div>
    </footer>
  );
}
