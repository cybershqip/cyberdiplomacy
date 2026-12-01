import type { T2 } from "./gjuha";
export type Perfaqesi = { emri: T2; flamuri: string };
export const ncsi = { renditja: 1, piket: 98.33, url: "https://ncsi.ega.ee/ncsi-index/" };
const s = (sq: string, en: string, flamuri: string): Perfaqesi => ({ emri: { sq, en }, flamuri });

export const shtetet: Perfaqesi[] = [
  s("Arabia Saudite", "Saudi Arabia", "🇸🇦"), s("Australia", "Australia", "🇦🇺"), s("Austria", "Austria", "🇦🇹"),
  s("Azerbajxhani", "Azerbaijan", "🇦🇿"), s("Belgjika", "Belgium", "🇧🇪"), s("Bosnjë e Hercegovinë", "Bosnia and Herzegovina", "🇧🇦"),
  s("Brazili", "Brazil", "🇧🇷"), s("Bullgaria", "Bulgaria", "🇧🇬"), s("Çekia", "Czechia", "🇨🇿"),
  s("Danimarka", "Denmark", "🇩🇰"), s("Egjipti", "Egypt", "🇪🇬"), s("Emiratet e Bashkuara Arabe", "United Arab Emirates", "🇦🇪"),
  s("Franca", "France", "🇫🇷"), s("Gjermania", "Germany", "🇩🇪"), s("Greqia", "Greece", "🇬🇷"),
  s("Holanda", "Netherlands", "🇳🇱"), s("Hungaria", "Hungary", "🇭🇺"), s("Indonezia", "Indonesia", "🇮🇩"),
  s("Izraeli", "Israel", "🇮🇱"), s("Italia", "Italy", "🇮🇹"), s("Japonia", "Japan", "🇯🇵"),
  s("Kanadaja", "Canada", "🇨🇦"), s("Katari", "Qatar", "🇶🇦"), s("Kenia", "Kenya", "🇰🇪"),
  s("Kina", "China", "🇨🇳"), s("Kosova", "Kosovo", "🇽🇰"), s("Kroacia", "Croatia", "🇭🇷"),
  s("Kuvajti", "Kuwait", "🇰🇼"), s("Mali i Zi", "Montenegro", "🇲🇪"), s("Maqedonia e Veriut", "North Macedonia", "🇲🇰"),
  s("Mbretëria e Bashkuar", "United Kingdom", "🇬🇧"), s("Polonia", "Poland", "🇵🇱"), s("Rumania", "Romania", "🇷🇴"),
  s("Rusia", "Russia", "🇷🇺"), s("Selia e Shenjtë", "Holy See", "🇻🇦"), s("Serbia", "Serbia", "🇷🇸"),
  s("Shtetet e Bashkuara të Amerikës", "United States", "🇺🇸"), s("Sllovakia", "Slovakia", "🇸🇰"), s("Sllovenia", "Slovenia", "🇸🇮"),
  s("Spanja", "Spain", "🇪🇸"), s("Suedia", "Sweden", "🇸🇪"), s("Turqia", "Türkiye", "🇹🇷"),
  s("Ukraina", "Ukraine", "🇺🇦"), s("Zvicra", "Switzerland", "🇨🇭"),
];

export const organizatat: Perfaqesi[] = [
  s("Bashkimi Evropian", "European Union", "🇪🇺"), s("Këshilli i Evropës", "Council of Europe", "🏛️"),
  s("NATO", "NATO", "🛡️"), s("OKB", "United Nations", "🇺🇳"), s("OSBE", "OSCE", "🏛️"), s("UNESCO", "UNESCO", "🇺🇳"),
];
