import type { Metadata } from "next";
import "./globals.css";
import Navigimi from "@/components/Navigimi";
import Flamujt from "@/components/Flamujt";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "CyberDiplomacy",
  description: "Inteligjencë kibernetike dhe gjeopolitike për Shqipërinë",
  icons: { icon: `${BASE}/logo.png` },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sq">
      <body className="flex min-h-screen flex-col">
        <Flamujt />
        <Navigimi />
        <div className="flex-1">{children}</div>
        <footer className="mt-12 border-t border-slate-800 bg-[#081520]">
          <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-3 px-10 py-6 text-xs text-slate-400">
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${BASE}/logo.png`} alt="" className="h-7 w-7 object-contain" />
              <span>© {new Date().getFullYear()} CyberDiplomacy. Të gjitha të drejtat e rezervuara.</span>
            </div>
            <span>Burime të hapura (OSINT) · Projekt i pavarur</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
