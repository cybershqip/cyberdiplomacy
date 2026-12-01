"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Gj = "sq" | "en";
export type T2 = { sq: string; en: string };

const Ctx = createContext<{ gj: Gj; vendos: (g: Gj) => void }>({ gj: "sq", vendos: () => {} });

export function GjuhaProvider({ children }: { children: ReactNode }) {
  const [gj, setGj] = useState<Gj>("sq");
  useEffect(() => { if (localStorage.getItem("gjuha") === "en") setGj("en"); }, []);
  useEffect(() => { document.documentElement.lang = gj; }, [gj]);
  const vendos = (g: Gj) => { setGj(g); localStorage.setItem("gjuha", g); };
  return <Ctx.Provider value={{ gj, vendos }}>{children}</Ctx.Provider>;
}

export function useGjuha() {
  const { gj, vendos } = useContext(Ctx);
  const t = (x: T2 | string) => (typeof x === "string" ? x : x[gj]);
  return { gj, vendos, t };
}
