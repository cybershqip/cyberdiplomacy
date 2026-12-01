"use client";

import CountryShape, { type MapAsset, type Vije } from "@/components/CountryShape";
import BoxetStrategjike from "@/cd/BoxetStrategjike";
import { useGjuha } from "@/cd/gjuha";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const TR = { sq: "Tiranë", en: "Tirana" };

const pikat: MapAsset[] = [
  { name: { sq: "Aeroporti Ndërkombëtar i Tiranës Nënë Tereza", en: "Tirana International Airport Mother Teresa" }, city: { sq: "Rinas, Tiranë", en: "Rinas, Tirana" }, category: "AIRPORT", coordinates: [19.7206, 41.4147], status: "OPERATIONAL",
    description: { sq: "Aeroporti kryesor ndërkombëtar i vendit.", en: "The country's main international airport." } },
  { name: { sq: "Aeroporti Ndërkombëtar i Vlorës", en: "Vlorë International Airport" }, city: { sq: "Vlorë", en: "Vlorë" }, category: "AIRPORT", coordinates: [19.43, 40.53], status: "PLANNED",
    description: { sq: "Aeroporti i ri, i menduar për të lehtësuar trafikun e Rinasit dhe për të lidhur bregdetin jugor me tregjet turistike e tregtare. Ende jo në funksion.", en: "New airport designed to ease traffic at Tirana and connect the southern coast with tourist and commercial markets. Not yet operational." } },
  { name: { sq: "Porti i Durrësit", en: "Port of Durrës" }, city: { sq: "Durrës", en: "Durrës" }, category: "PORT", coordinates: [19.4572, 41.3097], status: "OPERATIONAL",
    description: { sq: "Porti më i madh tregtar dhe i pasagjerëve në Shqipëri.", en: "Albania's largest commercial and passenger port." } },
  { name: { sq: "Baza Detare e NATO-s në Porto Romano", en: "NATO Naval Base at Porto Romano" }, city: { sq: "Durrës", en: "Durrës" }, category: "NAVAL", coordinates: [19.42, 41.39], status: "PLANNED",
    description: { sq: "Infrastrukturë e re ushtarake detare në zhvillim pranë portit të ri tregtar në veri të Durrësit, për të forcuar praninë detare dhe mbështetjen logjistike të NATO-s në krahun juglindor.", en: "New military maritime infrastructure under development next to the new commercial port north of Durrës, strengthening NATO's naval presence and logistics on its south-eastern flank." } },
  { name: { sq: "RASH – ANIX", en: "RASH – ANIX" }, city: TR, category: "DATACENTER", coordinates: [19.8068, 41.3324], status: "OPERATIONAL",
    description: { sq: "Nyje akademike dhe pikë ndërlidhjeje interneti.", en: "Academic network node and internet exchange point." } },
  { name: { sq: "Baza Ajrore e NATO-s në Kuçovë", en: "NATO Air Base at Kuçovë" }, city: { sq: "Kuçovë", en: "Kuçovë" }, category: "BASE", coordinates: [19.9019, 40.7719], status: "OPERATIONAL",
    description: { sq: "E rikonstruktuar me financim të NATO-s dhe e inauguruar në 2024; qendër logjistike, operacionale dhe stërvitore për Ballkanin Perëndimor.", en: "Rebuilt with NATO funding and inaugurated in 2024; a logistics, operations and training hub for the Western Balkans." } },
  { name: { sq: "Baza Detare e Pashalimanit", en: "Pashaliman Naval Base" }, city: { sq: "Vlorë", en: "Vlorë" }, category: "NAVAL", coordinates: [19.478, 40.335], status: "OPERATIONAL",
    description: { sq: "Bazë detare, bashkëpunim me Turqinë.", en: "Naval base, cooperation with Türkiye." } },
  { name: { sq: "SHISH", en: "SHISH" }, city: TR, category: "INSTITUTION", coordinates: [19.815, 41.322], status: "OPERATIONAL",
    description: { sq: "Shërbimi Informativ Shtetëror.", en: "State Intelligence Service." } },
  { name: { sq: "AKSK", en: "AKSK" }, city: TR, category: "INSTITUTION", coordinates: [19.83, 41.34], status: "OPERATIONAL",
    description: { sq: "Autoriteti Kombëtar për Sigurinë Kibernetike.", en: "National Cyber Security Authority." } },
  { name: { sq: "Kryegjyshata Botërore Bektashiane", en: "World Headquarters of the Bektashi Order" }, city: TR, category: "RELIGIOUS", coordinates: [19.848, 41.336],
    description: { sq: "Qendra botërore e Urdhrit Bektashi.", en: "World centre of the Bektashi Order." } },
  { name: { sq: "Kampi Ashraf 3 (MEK)", en: "Camp Ashraf 3 (MEK)" }, city: { sq: "Manëz, Durrës", en: "Manëz, Durrës" }, category: "RISK", coordinates: [19.60, 41.43],
    description: { sq: "Që nga viti 2016, me kërkesë të SHBA-së, Shqipëria strehon rreth 3.000 anëtarë të Muxhahedinëve të Popullit (MEK), opozita iraniane në mërgim, në kompleksin e fortifikuar Ashraf 3. Prania e tyre e ka bërë vendin objektiv të hakmarrjes iraniane: sulmet kibernetike të grupit Homeland Justice në 2022 çuan në ndërprerjen e marrëdhënieve diplomatike me Iranin. Që nga 2023 autoritetet shqiptare kanë shtrënguar kontrollet mbi aktivitetet e kampit.", en: "Since 2016, at the request of the US, Albania has hosted around 3,000 members of the People's Mujahedin (MEK), the exiled Iranian opposition, in the fortified Ashraf 3 compound. Their presence has made the country a target of Iranian retaliation: the 2022 Homeland Justice cyberattacks led Albania to cut diplomatic ties with Iran. Since 2023 Albanian authorities have tightened controls on the camp's activities." } },
  { name: { sq: "Minierat e kromit të Bulqizës", en: "Bulqizë chromium mines" }, city: { sq: "Bulqizë", en: "Bulqizë" }, category: "MINING", coordinates: [20.25, 41.49], status: "OPERATIONAL",
    description: { sq: "Një nga rezervat më të rëndësishme të kromit në Evropë. Shqipëria ka gjithashtu depozita hekur-nikeli dhe bakri, lëndë të para për industrinë metalurgjike.", en: "One of Europe's most significant chromium reserves. Albania also holds iron-nickel and copper deposits, key raw materials for the metallurgical industry." } },
  { name: { sq: "Interkonektori elektrik nëndetar Itali–Shqipëri", en: "Italy–Albania submarine power interconnector" }, city: { sq: "Vlorë", en: "Vlorë" }, category: "POWER", coordinates: [19.49, 40.47], status: "PLANNED",
    description: { sq: "Projekt i marrëveshjes trepalëshe Itali–Shqipëri–Emiratet e Bashkuara Arabe (janar 2025, mbi 1 miliard €). Do të lidhë zonën e Vlorës me Puglian për eksportin e energjisë së rinovueshme drejt Italisë, me përfshirjen e Terna dhe KESH.", en: "Project under the Italy–Albania–UAE trilateral agreement (January 2025, over €1 billion). It will link the Vlorë area with Puglia to export renewable energy to Italy, involving Terna and KESH." } },
  { name: { sq: "GreenMed", en: "GreenMed" }, city: { sq: "Durrës", en: "Durrës" }, category: "CABLE", coordinates: [19.40, 41.27],
    description: { sq: "Sistem kabllor nëndetar i Sparkle që përshkon Adriatikun dhe lidh Italinë me Kroacinë, Malin e Zi, Shqipërinë, Greqinë dhe Turqinë: një korridor dixhital alternativ drejt Mesdheut lindor.", en: "Sparkle submarine cable system crossing the Adriatic and linking Italy with Croatia, Montenegro, Albania, Greece and Türkiye: an alternative digital corridor to the Eastern Mediterranean." } },
  { name: { sq: "Korridori Paneuropian VIII", en: "Pan-European Corridor VIII" }, city: { sq: "Durrës – Qafë Thanë", en: "Durrës – Qafë Thanë" }, category: "CORRIDOR", coordinates: [20.08, 41.11],
    description: { sq: "Shqipëria është terminali adriatik i këtij korridori strategjik të mbështetur nga BE-ja, që lidh rrugë dhe hekurudha drejt Maqedonisë së Veriut dhe porteve bullgare të Detit të Zi.", en: "Albania is the Adriatic terminal of this EU-backed strategic corridor, linking road and rail routes towards North Macedonia and Bulgaria's Black Sea ports." } },
  { name: { sq: "Gazsjellësi Trans-Adriatik (TAP)", en: "Trans Adriatic Pipeline (TAP)" }, city: { sq: "Fier", en: "Fier" }, category: "PIPELINE", coordinates: [19.56, 40.72], status: "OPERATIONAL",
    description: { sq: "Gazsjellësi më i rëndësishëm energjetik që kalon nëpër Shqipëri drejt Italisë.", en: "The most important energy pipeline crossing Albania towards Italy." } },
];

const vija: Vije[] = [
  { emri: { sq: "Gazsjellësi TAP", en: "TAP pipeline" }, ngjyra: "#f59e0b",
    koordinata: [[20.99, 40.63], [20.78, 40.70], [20.40, 40.75], [20.05, 40.78], [19.70, 40.76], [19.38, 40.80]] },
  { emri: { sq: "Korridori VIII", en: "Corridor VIII" }, ngjyra: "#a78bfa",
    koordinata: [[19.45, 41.31], [19.64, 41.08], [20.08, 41.11], [20.45, 41.17], [20.60, 41.14]] },
  { emri: { sq: "Interkonektori Itali–Shqipëri", en: "Italy–Albania interconnector" }, ngjyra: "#84cc16",
    koordinata: [[19.49, 40.47], [19.30, 40.55], [19.05, 40.65]] },
];

export default function Home() {
  const { t } = useGjuha();
  return (
    <main className="mx-auto max-w-[1600px] px-10">
      <section className="border-b border-slate-800 py-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-red-400">{t({ sq: "Inteligjencë strategjike", en: "Strategic intelligence" })}</p>
        <h2 className="mt-2 text-3xl font-semibold">{t({ sq: "Pamja strategjike e Shqipërisë", en: "Albania Strategic Overview" })}</h2>
        <p className="mt-2 text-sm text-slate-400">
          {t({ sq: "Infrastruktura kritike, institucionet e sigurisë dhe pikat kyçe strategjike të vendit.", en: "Critical infrastructure, security institutions and the country's key strategic sites." })}
        </p>
      </section>
      <section className="py-8">
        <h2 className="mb-4 text-2xl font-semibold">🇦🇱 {t({ sq: "Shqipëria", en: "Albania" })}</h2>
        <div className="flex min-h-[680px] items-center justify-center rounded-2xl border border-slate-800/70 bg-[#071521]/50">
          <CountryShape src={`${BASE}/geo/albania.geojson`} name={t({ sq: "Shqipëria", en: "Albania" })} assets={pikat} vija={vija} />
        </div>
        <BoxetStrategjike />
      </section>
    </main>
  );
}
