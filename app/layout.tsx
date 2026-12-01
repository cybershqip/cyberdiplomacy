import type { Metadata } from "next";
import "./globals.css";
import Navigimi from "@/components/Navigimi";
import Flamujt from "@/components/Flamujt";
import Fundi from "@/components/Fundi";
import { GjuhaProvider } from "@/cd/gjuha";

export const metadata: Metadata = {
  title: "CyberDiplomacy",
  description: "Inteligjencë kibernetike dhe gjeopolitike për Shqipërinë",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sq">
      <body className="flex min-h-screen flex-col">
        <GjuhaProvider>
          <Flamujt />
          <Navigimi />
          <div className="flex-1">{children}</div>
          <Fundi />
        </GjuhaProvider>
      </body>
    </html>
  );
}
