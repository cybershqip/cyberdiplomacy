"use client";

import { useEffect, useMemo, useState } from "react";
import { geoMercator, geoPath } from "d3-geo";

export type MapAsset = {
  name: string;
  city: string;
  category: "PORT" | "AIRPORT" | "DATACENTER" | "CABLE" | "INSTITUTION" | "BASE" | "NAVAL" | "RELIGIOUS" | "PIPELINE";
  coordinates: [number, number];
  description?: string;
  status?: "OPERATIONAL" | "PLANNED";
};
export type Vije = { emri: string; koordinata: [number, number][] };

const KUQ = "#e41e20";
const icons: Record<MapAsset["category"], string> = {
  PORT: "⚓", AIRPORT: "✈️", DATACENTER: "🗄️", CABLE: "🌐", INSTITUTION: "🏛️",
  BASE: "🛡️", NAVAL: "⚓", RELIGIOUS: "🕌", PIPELINE: "🔥",
};
const kategorite: Record<MapAsset["category"], string> = {
  PORT: "PORT", AIRPORT: "AEROPORT", DATACENTER: "QENDËR TË DHËNASH", CABLE: "KABËLL NËNDETAR",
  INSTITUTION: "INSTITUCION", BASE: "BAZË USHTARAKE", NAVAL: "BAZË DETARE",
  RELIGIOUS: "QENDËR FETARE", PIPELINE: "INFRASTRUKTURË ENERGJETIKE",
};
const statuset = { OPERATIONAL: "NË FUNKSION", PLANNED: "NË PLANIFIKIM" };

export default function CountryShape({ src, name, assets = [], vija = [] }: { src: string; name: string; assets?: MapAsset[]; vija?: Vije[] }) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [geo, setGeo] = useState<any>(null);
  const [zgjedhur, setZgjedhur] = useState<string | null>(null);

  useEffect(() => {
    fetch(src).then((r) => r.json()).then(setGeo);
  }, [src]);

  const { pathData, points, lines } = useMemo(() => {
    if (!geo) return { pathData: "", points: [], lines: [] };
    const projection = geoMercator().fitExtent([[60, 35], [440, 625]], geo);
    const path = geoPath(projection);
    return {
      pathData: path(geo) || "",
      lines: vija.map((v) => ({ emri: v.emri, d: path({ type: "LineString", coordinates: v.koordinata }) || "" })),
      points: assets.flatMap((a) => {
        const p = projection(a.coordinates);
        return p ? [{ ...a, x: p[0], y: p[1] }] : [];
      }),
    };
  }, [geo, assets, vija]);

  const selected = points.find((p) => p.name === zgjedhur) ?? null;
  const renditura = [...points].sort((a, b) => Number(a.name === zgjedhur) - Number(b.name === zgjedhur));

  return (
    <div className="flex flex-wrap items-start justify-center gap-14">
      <svg viewBox="0 0 500 660" className="h-[640px] w-[500px] max-w-full" role="img" aria-label={`Harta strategjike – ${name}`}>
        <defs>
          <filter id="country-glow">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <path d={pathData} fill="#1a0d10" stroke={KUQ} strokeWidth="2" vectorEffect="non-scaling-stroke" filter="url(#country-glow)" />
        {lines.map((l) => (
          <path key={l.emri} d={l.d} fill="none" stroke="#f59e0b" strokeWidth="3" strokeDasharray="6 4" strokeLinecap="round"><title>{l.emri}</title></path>
        ))}
        {renditura.map((p) => {
          const aktiv = p.name === zgjedhur;
          return (
            <g key={p.name} className="cursor-pointer" onClick={() => setZgjedhur(p.name)}>
              <circle cx={p.x} cy={p.y} r={aktiv ? 24 : 19} fill="#06111b" stroke={aktiv ? "#ffffff" : KUQ} strokeWidth={aktiv ? 3 : 1.5} />
              <text x={p.x} y={p.y + 6} textAnchor="middle" fontSize="17">{icons[p.category]}</text>
              <title>{p.name}</title>
            </g>
          );
        })}
      </svg>

      <aside className="w-[390px] max-w-full">
        <p className="text-xs font-semibold tracking-[0.2em] text-slate-400">ZGJIDHNI ASETIN</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {points.map((p) => (
            <button key={p.name} type="button" onClick={() => setZgjedhur(p.name)}
              className={`rounded-md border px-3 py-1.5 text-xs transition ${
                p.name === zgjedhur ? "border-red-500 bg-red-500/15 text-red-200" : "border-slate-700 bg-[#0b1824] text-slate-200 hover:border-red-400"
              }`}>
              {icons[p.category]} {p.name}
            </button>
          ))}
        </div>

        {selected ? (
          <div className="relative mt-6 rounded-xl border border-red-900 bg-[#0b1824] p-6">
            <button type="button" onClick={() => setZgjedhur(null)} aria-label="Mbyll"
              className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-md border border-slate-600 text-slate-300 hover:border-red-500 hover:text-red-400">✕</button>
            <div className="flex items-center gap-3 pr-10">
              <span className="text-3xl">{icons[selected.category]}</span>
              {selected.status && (
                <span className="rounded border border-emerald-800 px-2 py-1 text-[10px] font-semibold text-emerald-400">{statuset[selected.status]}</span>
              )}
            </div>
            <p className="mt-4 text-xs font-semibold tracking-[0.2em] text-red-400">{kategorite[selected.category]}</p>
            <h3 className="mt-2 text-lg font-semibold text-white">{selected.name}</h3>
            <p className="mt-2 text-sm text-slate-300">{selected.city}, Shqipëri</p>
            {selected.description && <p className="mt-5 text-sm leading-6 text-slate-300">{selected.description}</p>}
          </div>
        ) : (
          <div className="mt-6 border-l border-slate-700 pl-6">
            <p className="max-w-[320px] text-sm leading-6 text-slate-300">Zgjidhni një aset nga lista ose një ikonë në hartë për të parë detajet.</p>
            <p className="mt-4 flex items-center gap-2 text-xs text-slate-300">
              <span className="inline-block h-0 w-6 border-t-2 border-dashed border-amber-500" /> Gazsjellësi TAP
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
