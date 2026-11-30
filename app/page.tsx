"use client";

import CountryShape, { MapAsset } from "@/components/CountryShape";
import BoxetStrategjike from "@/cd/BoxetStrategjike";

type K = MapAsset["category"];

const pikat: MapAsset[] = [
  { name: "Aeroporti Ndërkombëtar i Tiranës Nënë Tereza", city: "Rinas, Tiranë", category: "AIRPORT" as K, coordinates: [19.7206, 41.4147], description: "Aeroporti kryesor ndërkombëtar i vendit.", status: "OPERATIONAL" },
  { name: "Porti i Durrësit", city: "Durrës", category: "PORT" as K, coordinates: [19.4572, 41.3097], description: "Porti më i madh tregtar dhe i pasagjerëve në Shqipëri.", status: "OPERATIONAL" },
  { name: "RASH – ANIX", city: "Tiranë", category: "DATACENTER" as K, coordinates: [19.8068, 41.3324], description: "Nyje akademike dhe pikë ndërlidhjeje interneti.", status: "OPERATIONAL" },
  { name: "Baza Ajrore e NATO-s në Kuçovë", city: "Kuçovë", category: "BASE" as K, coordinates: [19.9019, 40.7719], description: "Bazë ajrore e NATO-s.", status: "OPERATIONAL" },
  { name: "Baza Detare e Pashalimanit", city: "Vlorë", category: "NAVAL" as K, coordinates: [19.478, 40.335], description: "Bazë detare, bashkëpunim me Turqinë.", status: "OPERATIONAL" },
  { name: "SHISH", city: "Tiranë", category: "INSTITUTION" as K, coordinates: [19.815, 41.322], description: "Shërbimi Informativ Shtetëror.", status: "OPERATIONAL" },
  { name: "AKSK", city: "Tiranë", category: "INSTITUTION" as K, coordinates: [19.83, 41.34], description: "Autoriteti Kombëtar për Sigurinë Kibernetike.", status: "OPERATIONAL" },
  { name: "Kryegjyshata Botërore Bektashiane", city: "Tiranë", category: "RELIGIOUS" as K, coordinates: [19.848, 41.336], description: "Qendra botërore e Urdhrit Bektashi.", status: "OPERATIONAL" },
  { name: "Gazsjellësi Trans-Adriatik (TAP)", city: "Fier", category: "PIPELINE" as K, coordinates: [19.56, 40.72], description: "Gazsjellësi më i rëndësishëm energjetik që kalon nëpër Shqipëri drejt Italisë.", status: "OPERATIONAL" },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-[1600px] px-10">
      <section className="border-b border-slate-800 py-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-red-400">Inteligjencë strategjike</p>
        <h2 className="mt-2 text-3xl font-semibold">Pamja strategjike e Shqipërisë</h2>
        <p className="mt-2 text-sm text-slate-500">Infrastruktura kritike, institucionet e sigurisë dhe pikat kyçe strategjike të vendit.</p>
      </section>

      <section className="py-8">
        <h2 className="mb-4 text-2xl font-semibold">🇦🇱 Shqipëria</h2>
        <div className="flex min-h-[680px] items-center justify-center rounded-2xl border border-slate-800/70 bg-[#071521]/50">
          <CountryShape src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/geo/albania.geojson`} name="Shqipëria" assets={pikat} />
        </div>
        <BoxetStrategjike />
      </section>
    </main>
  );
}
