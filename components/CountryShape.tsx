"use client";

import { useEffect, useMemo, useState } from "react";
import { geoMercator, geoPath } from "d3-geo";
import { useGjuha, type T2 } from "@/cd/gjuha";

export type Kategori = "PORT" | "AIRPORT" | "DATACENTER" | "CABLE" | "INSTITUTION" | "BASE" | "NAVAL" | "RELIGIOUS" | "PIPELINE" | "RISK" | "MINING" | "POWER" | "CORRIDOR";
export type MapAsset = { name: T2; city: T2; category: Kategori; coordinates: [number, number]; description?: T2; status?: "OPERATIONAL" | "PLANNED" };
export type Vije = { emri: T2; ngjyra: string; koordinata: [number, number][] };

const KUQ = "#e41e20";
const icons: Record<Kategori, string> = {
  PORT: "⚓", AIRPORT: "✈️", DATACENTER: "🗄️", CABLE: "🌐", INSTITUTION: "🏛️", BASE: "🛡️", NAVAL: "⚓",
  RELIGIOUS: "🕌", PIPELINE: "🔥", RISK: "⚠️", MINING: "⛏️", POWER: "⚡", CORRIDOR: "🛣️",
};
const kategorite: Record<Kategori, T2> = {
  PORT: { sq: "PORT", en: "PORT" },
  AIRPORT: { sq: "AEROPORT", en: "AIRPORT" },
  DATACENTER: { sq: "QENDËR TË DHËNASH", en: "DATA CENTRE" },
  CABLE: { sq: "KABËLL NËNDETAR", en: "SUBMARINE CABLE" },
  INSTITUTION: { sq: "INSTITUCION", en: "INSTITUTION" },
  BASE: { sq: "BAZË USHTARAKE", en: "MILITARY BASE" },
  NAVAL: { sq: "BAZË DETARE", en: "NAVAL BASE" },
  RELIGIOUS: { sq: "QENDËR FETARE", en: "RELIGIOUS CENTRE" },
  PIPELINE: { sq: "INFRASTRUKTURË ENERGJETIKE", en: "ENERGY INFRASTRUCTURE" },
  RISK: { sq: "FAKTOR RREZIKU", en: "RISK FACTOR" },
  MINING: { sq: "BURIME MINERALE", en: "MINERAL RESOURCES" },
  POWER: { sq: "INTERKONEKSION ENERGJETIK", en: "POWER INTERCONNECTION" },
  CORRIDOR: { sq: "KORRIDOR TRANSPORTI", en: "TRANSPORT CORRIDOR" },
};
const statuset: Record<"OPERATIONAL" | "PLANNED", T2> = {
  OPERATIONAL: { sq: "NË FUNKSION", en: "OPERATIONAL" },
  PLANNED: { sq: "NË NDËRTIM / PLANIFIKIM", en: "UNDER DEVELOPMENT" },
};

export default function CountryShape({ src, name, assets = [], vija = [] }: { src: string; name: string; assets?: MapAsset[]; vija?: Vije[] }) {
  const { t } = useGjuha();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [geo, setGeo] = useState<any>(null);
  const [zgjedhur, setZgjedhur] = useState<string | null>(null);

  useEffect(() => { fetch(src).then((r) => r.json()).then(setGeo); }, [src]);

  const { pathData, points, lines } = useMemo(() => {
    if (!geo) return { pathData: "", points: [], lines: [] };
    const projection = geoMercator().fitExtent([[60, 35], [440, 625]], geo);
    const path = geoPath(projection);
    return {
      pathData: path(geo) || "",
      lines: vija.map((v) => ({ ...v, d: path({ type: "LineString", coordinates: v.koordinata }) || "" })),
      points: assets.flatMap((a) => { const p = projection(a.coordinates); return p ? [{ ...a, x: p[0], y: p[1] }] : []; }),
    };
  }, [geo, assets, vija]);

  const selected = points.find((p) => p.name.sq === zgjedhur) ?? null;
  const renditura = [...points].sort((a, b) => Number(a.name.sq === zgjedhur) - Number(b.name.sq === zgjedhur));

  return (
    <div className="flex flex-wrap items-start justify-center gap-14">
      <svg viewBox="0 0 500 660" className="h-[640px] w-[500px] max-w-full" role="img" aria-label={name}>
        <defs>
          <filter id="country-glow">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <path d={pathData} fill="#1a0d10" stroke={KUQ} strokeWidth="2" vectorEffect="non-scaling-stroke" filter="url(#country-glow)" />
        {lines.map((l) => (
          <path key={l.emri.sq} d={l.d} fill="none" stroke={l.ngjyra} strokeWidth="3" strokeDasharray="6 4" strokeLinecap="round"><title>{t(l.emri)}</title></path>
        ))}
        {renditura.map((p) => {
          const aktiv = p.name.sq === zgjedhur;
          const planned = p.status === "PLANNED";
          return (
            <g key={p.name.sq} className="cursor-pointer" onClick={() => setZgjedhur(p.name.sq)}>
              <circle cx={p.x} cy={p.y} r={aktiv ? 24 : 19} fill="#06111b"
                stroke={aktiv ? "#ffffff" : planned ? "#f59e0b" : KUQ} strokeWidth={aktiv ? 3 : 1.5}
                strokeDasharray={planned && !aktiv ? "4 3" : undefined} />
              <text x={p.x} y={p.y + 6} textAnchor="middle" fontSize="17">{icons[p.category]}</text>
              <title>{t(p.name)}</title>
            </g>
          );
        })}
      </svg>

      <aside className="w-[390px] max-w-full">
        <p className="text-xs font-semibold tracking-[0.2em] text-slate-400">{t({ sq: "ZGJIDHNI ASETIN", en: "SELECT AN ASSET" })}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {points.map((p) => (
            <button key={p.name.sq} type="button" onClick={() => setZgjedhur(p.name.sq)}
              className={`rounded-md border px-3 py-1.5 text-xs transition ${
                p.name.sq === zgjedhur ? "border-red-500 bg-red-500/15 text-red-200" : "border-slate-700 bg-[#0b1824] text-slate-200 hover:border-red-400"}`}>
              {icons[p.category]} {t(p.name)}
            </button>
          ))}
        </div>

        {selected ? (
          <div className="relative mt-6 rounded-xl border border-red-900 bg-[#0b1824] p-6">
            <button type="button" onClick={() => setZgjedhur(null)} aria-label={t({ sq: "Mbyll", en: "Close" })}
              className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-md border border-slate-600 text-slate-300 hover:border-red-500 hover:text-red-400">✕</button>
            <div className="flex items-center gap-3 pr-10">
              <span className="text-3xl">{icons[selected.category]}</span>
              {selected.status && (
                <span className={`rounded border px-2 py-1 text-[10px] font-semibold ${
                  selected.status === "PLANNED" ? "border-amber-700 text-amber-400" : "border-emerald-800 text-emerald-400"}`}>
                  {t(statuset[selected.status])}
                </span>
              )}
            </div>
            <p className="mt-4 text-xs font-semibold tracking-[0.2em] text-red-400">{t(kategorite[selected.category])}</p>
            <h3 className="mt-2 text-lg font-semibold text-white">{t(selected.name)}</h3>
            <p className="mt-2 text-sm text-slate-300">{t(selected.city)}, {t({ sq: "Shqipëri", en: "Albania" })}</p>
            {selected.description && <p className="mt-5 text-sm leading-6 text-slate-300">{t(selected.description)}</p>}
          </div>
        ) : (
          <div className="mt-6 border-l border-slate-700 pl-6">
            <p className="max-w-[320px] text-sm leading-6 text-slate-300">
              {t({ sq: "Zgjidhni një aset nga lista ose një ikonë në hartë për të parë detajet.", en: "Select an asset from the list or an icon on the map to see the details." })}
            </p>
            {lines.map((l) => (
              <p key={l.emri.sq} className="mt-3 flex items-center gap-2 text-xs text-slate-300">
                <span className="inline-block h-0 w-6 border-t-2 border-dashed" style={{ borderColor: l.ngjyra }} /> {t(l.emri)}
              </p>
            ))}
            <p className="mt-3 flex items-center gap-2 text-xs text-slate-300">
              <span className="inline-block h-3 w-3 rounded-full border border-dashed border-amber-500" /> {t(statuset.PLANNED)}
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
