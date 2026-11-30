import type { Metadata } from "next";
import "./globals.css";
import Navigimi from "@/components/Navigimi";

export const metadata: Metadata = {
  title: "CyberDiplomacy",
  description: "Inteligjencë kibernetike dhe gjeopolitike për Shqipërinë",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sq">
      <body className="min-h-screen bg-[#06111b] text-white">
        <Navigimi />
        {children}
      </body>
    </html>
  );
}
