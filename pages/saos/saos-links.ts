// The link page on /saos#dev#: every site in one place. Loaded behind the
// password screen, but the repo is public: site URLs and repo names only,
// never passwords or access notes.
type Item = { name: string; url: string; note?: string; repo?: string };
type Group = { title: string; items: Item[] };

const GH = "https://github.com/Saos-EBB/";
// kev.dev is split into one repo and one deploy per page; the old domain only redirects.
const KEV = "https://kev-dev-gamma.vercel.app";
const ME = "https://kev-me.vercel.app";
const LESS = "https://kev-less.vercel.app";
const CT = "https://kev-ct.vercel.app";
const ACTIVE = "https://kev-active.vercel.app";
const LAB = "https://kev-adhdlab-saos.vercel.app";
const LEGACY = "https://kev-legacy-saos.vercel.app";
const CONCEPT = "https://yourbrand-concept.vercel.app";
const CASUAL = "https://kevdev-casual.vercel.app";

const GROUPS: Group[] = [
  {
    title: "Online",
    items: [
      { name: "kev.dev", url: KEV, note: "archiviert: aufgeteilt in die kev-*-Repos, leitet nur noch weiter", repo: "kev.dev" },
      { name: "kev-me", url: `${ME}/me`, note: "/me, /mockup, /links, Impressum, Datenschutz", repo: "kev-me" },
      { name: "kev-less", url: `${LESS}/lessAdhd`, note: "/lessAdhd (Scroll-Portfolio), /lessLab", repo: "kev-less" },
      { name: "kev-ct", url: `${CT}/ct-look`, note: "/ct-look (Kopf-CT)", repo: "kev-ct" },
      { name: "kev-active", url: `${ACTIVE}/adhdActivated`, note: "/adhdActivated mit Unterseiten", repo: "kev-active" },
      { name: "kev-adhdlab", url: `${LAB}/adhdLab`, note: "/adhdLab, /tryout", repo: "kev-adhdlab" },
      { name: "kev-legacy", url: `${LEGACY}/legacy`, note: "/legacy, /saos, /notHosted", repo: "kev-legacy" },
      { name: "YourBrand-Konzept", url: CONCEPT, note: "Plattformkonzept, früher kev.dev /yourbrand/", repo: "YourBrand/tree/main/concept-page" },
      { name: "Omas Puppenstube", url: "https://omas-puppenstube.vercel.app", note: "Puppen-Shop, Vorschau" },
      { name: "Maschenwerk", url: "https://maschenwerk.vercel.app", note: "Häkel-Shop, Vorschau", repo: "shop00" },
      { name: "YourBrand", url: "https://your-brand-three.vercel.app", note: "Community-Plattform", repo: "YourBrand" },
      { name: "Frost Grind", url: "https://saosgonegametry02.vercel.app", note: "Browser-Game, in Arbeit", repo: "AoeGrinder" },
      { name: "kev.dev Casual", url: CASUAL, note: "Produktseiten", repo: "kevdev-casual" },
      { name: "kev.dev Engineering", url: "https://kevdev-engineering.vercel.app", note: "technische Präsentation", repo: "kevdev-engineering" },
      { name: "b2b-cv", url: "https://saos-repo.vercel.app", repo: "b2b-cv" },
      { name: "cv", url: "https://saosme-navy.vercel.app", note: "Lebenslauf", repo: "cv" },
    ],
  },
  {
    title: "Dev-Seiten",
    items: [
      { name: "Horror", url: "#dev#horror" },
      { name: "Fatty", url: "#dev#fatty" },
      { name: "Ladescreen: Ballons", url: "#dev#ballon", note: "noch in Arbeit" },
    ],
  },
  {
    title: "Unterseiten",
    items: [
      { name: "kev-me: /me", url: `${ME}/me` },
      { name: "kev-me: Mockup", url: `${ME}/mockup`, note: "/me mit lebendem Hintergrund" },
      { name: "kev-me: More stuff", url: `${ME}/links` },
      { name: "kev-me: Impressum", url: `${ME}/impressum` },
      { name: "kev-me: Datenschutz", url: `${ME}/datenschutz` },
      { name: "kev-less: lessAdhd", url: `${LESS}/lessAdhd`, note: "Scroll-Portfolio" },
      { name: "kev-less: Projekte", url: `${LESS}/lessAdhd#projects` },
      { name: "kev-less: lessLab", url: `${LESS}/lessLab` },
      { name: "kev-ct: Kopf-CT", url: `${CT}/ct-look` },
      { name: "kev-active: adhdActivated", url: `${ACTIVE}/adhdActivated`, note: "bisherige Startseite" },
      { name: "adhdActivated: Über mich", url: `${ACTIVE}/adhdActivated/about` },
      { name: "adhdActivated: Projekte", url: `${ACTIVE}/adhdActivated/projects` },
      { name: "adhdActivated: YourBrand", url: `${ACTIVE}/adhdActivated/projects/yourbrand` },
      { name: "adhdActivated: TschoBBo", url: `${ACTIVE}/adhdActivated/projects/tschobbo` },
      { name: "adhdActivated: kev.dev", url: `${ACTIVE}/adhdActivated/projects/kevdev` },
      { name: "adhdActivated: Kontakt", url: `${ACTIVE}/adhdActivated/contact` },
      { name: "adhdActivated: Schluss", url: `${ACTIVE}/adhdActivated/end` },
      { name: "adhdActivated: Privacy", url: `${ACTIVE}/adhdActivated/privacy` },
      { name: "adhdActivated: Imprint", url: `${ACTIVE}/adhdActivated/imprint` },
      { name: "kev-adhdlab: adhdLab", url: `${LAB}/adhdLab` },
      { name: "kev-adhdlab: tryout", url: `${LAB}/tryout` },
      { name: "kev-legacy: Ältere Versionen", url: `${LEGACY}/legacy` },
      { name: "kev-legacy: notHosted", url: `${LEGACY}/notHosted`, note: "YourBrand und TschoBBo im Überblick" },
      { name: "Casual-Demo: Halde", url: `${CASUAL}/demos/#halde` },
      { name: "Casual-Demo: Kern", url: `${CASUAL}/demos/#kern` },
      { name: "Casual-Demo: Zirbn", url: `${CASUAL}/demos/#zirbn` },
    ],
  },
  {
    title: "Nicht online, nur Repo",
    items: [
      { name: "TschoBBo", url: `${GH}JoBBoT`, note: "Bewerbungs-Bot" },
      { name: "AniScript", url: `${GH}AniScript`, note: "Userscript" },
      { name: "ReleaseWatcher", url: `${GH}ReleaseWatcher`, note: "Release-Radar" },
      { name: "Oskalizer", url: `${GH}oskalizer`, note: "Tastatur-Spielzeug" },
      { name: "Renderder", url: `${GH}Renderder`, note: "3D-Renderer" },
      { name: "faceDots", url: `${GH}faceDots`, note: "Gesicht aus Punkten" },
      { name: "java-learning", url: `${GH}java-learning`, note: "Bootcamp" },
      { name: "RPN-Calculator", url: `${GH}RPN-Calculator`, note: "Bootcamp" },
      { name: "PersonalManagement", url: `${GH}PersonalManagement`, note: "Bootcamp" },
      { name: "Custom-Datastructures", url: `${GH}Custom-Datastructures` },
      { name: "-GAMES-", url: `${GH}-GAMES-` },
      { name: "pkemn", url: `${GH}pkemn` },
      { name: "GitHub-Profil", url: `${GH}Saos-EBB` },
      { name: "YourBrand.0.1", url: `${GH}YourBrand.0.1`, note: "Neubau" },
      { name: "XXX", url: `${GH}XXX`, note: "Backend" },
      { name: "XXX-Frontend", url: `${GH}XXX-Frontend` },
      { name: "SAOS.ME", url: `${GH}SAOS.ME`, note: "altes Portfolio" },
      { name: "Saos.meRework", url: `${GH}Saos.meRework` },
      { name: "monorepo", url: `${GH}monorepo` },
    ],
  },
];

const STYLE = `
  html, body { margin: 0; background: #0b0b0d; }
  .links { max-width: 560px; margin: 0 auto; padding: 40px 16px 64px; font: 16px/1.4 system-ui, sans-serif; color: #e8e2d6; }
  .links h1 { margin: 0 0 32px; font-size: 20px; font-weight: 600; }
  .links h2 { margin: 32px 0 10px; font-size: 13px; font-weight: 500; color: #a8a297; }
  .links ul { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; }
  .links li { display: flex; border: 1px solid #3a3a40; border-radius: 8px; background: #16161a; }
  .links a { color: inherit; text-decoration: none; }
  .links a:hover { background: #22222a; }
  .links a:focus-visible { outline: 2px solid #e8e2d6; outline-offset: -2px; }
  .links .main { flex: 1; min-width: 0; padding: 12px 14px; border-radius: 7px; }
  .links .main small { display: block; font-size: 13px; color: #a8a297; }
  .links footer { margin-top: 40px; font-size: 13px; color: #a8a297; }
  .links footer a { text-decoration: underline; }
  .links .repo { display: grid; place-items: center; padding: 0 14px; font-size: 13px; color: #a8a297; border-left: 1px solid #3a3a40; border-radius: 0 7px 7px 0; }
`;

const external = (url: string) => (url.startsWith("#") ? "" : ` target="_blank" rel="noopener"`);

function row({ name, url, note, repo }: Item) {
  return `<li>
    <a class="main" href="${url}"${external(url)}>${name}${note ? `<small>${note}</small>` : ""}</a>
    ${repo ? `<a class="repo" href="${GH}${repo}"${external(GH)}>Repo</a>` : ""}
  </li>`;
}

export function showLinks() {
  document.title = "saos#dev# | KevinSchaberl | SAØSGØNE";
  document.body.innerHTML = `<style>${STYLE}</style><main class="links">
    <h1>saos#dev#</h1>
    ${GROUPS.map((g) => `<h2>${g.title}</h2><ul>${g.items.map(row).join("")}</ul>`).join("")}
    <footer><a href="https://kev-me.vercel.app/impressum">Impressum</a> · <a href="https://kev-me.vercel.app/datenschutz">Datenschutz</a></footer>
  </main>`;
}
