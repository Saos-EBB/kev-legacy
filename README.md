# kev-legacy

Das Archiv-Ende von kev.dev: eine Liste der älteren Versionen, eine Übersicht über zwei Projekte ohne öffentliches Hosting und eine versteckte Seite mit zwei Browser-Spielen und einem Ladescreen-Experiment.

Live: https://kev-legacy-saos.vercel.app

| Route | Inhalt |
|---|---|
| `/` | leitet auf `/legacy` weiter |
| `/legacy` | Liste der früheren Fassungen von kev.dev, jede mit eigenem Deploy |
| `/notHosted` | YourBrand und TschoBBo im Überblick (Screens, Videos, SQL, Loadtester), nur Deutsch |
| `/saos` | leer, außer der URL-Hash nennt eine Variante; alle `#dev`-Varianten liegen hinter einem Passwort |
| `/saos#dev` | Link-Übersicht über alle Seiten und Repos |
| `/saos#dev#horror` | „Hinter dir“, ein First-Person-Horrorspiel |
| `/saos#dev#fatty` | „Fatty“, eine Physik-Spielerei mit einer Figur zum Ohrfeigen |
| `/saos#dev#ballon` | der Ballon-Ladescreen, für sich allein, noch in Arbeit |

## Die Idee

- **`/legacy`**: „Frühere Fassungen von kev.dev. Sie bleiben online, wie sie waren.“ (`pages/legacy/index.html`). Die Seite verlinkt adhdActivated (die bisherige Startseite), lessAdhd (die ruhigere Variante), das Kopf-CT und „More stuff“. Seit der Aufteilung liegt jede davon in einem eigenen Repo.
- **`/notHosted`**: „YourBrand und TschoBBo im Überblick: Umfang, Videos, Screens, die Postgres-Abfragen samt ihrer Geschichte und der Loadtester.“ Der Grund: „Beide Projekte hängen an Datenbanken, Diensten oder lokalen Modellen, und das soll nicht dauerhaft offen im Netz laufen. Hier sieht man trotzdem, was alles dazugehört.“ (Kevins Beschreibung in `kev-me`, `pages/links/links.ts`). Eine Live-Demo gibt es auf Anfrage. Dafür hat die Seite ein kleines Formular, das einen Anfragetext zum Kopieren baut.
- **`/saos`**: eine versteckte Werkbank. Hier liegen Dinge, die (noch) nicht auf die Hauptseite gehören: das Horrorspiel, Fatty und der Ballon-Loader, „not on the site for now“ (`src/intro/balloon-page.ts`). Laut Commit-Historie entstand das Horror-Labyrinth am 2026-10-29 unter `/saos#dev#horror` und wuchs in den folgenden Tagen um Kämpfe, Waffen und eine Arena. Fatty und das Passwort kamen am 2026-10-30 dazu, der Ballon-Loader am 2026-10-31.

## Die Technik dahinter

**Stack:** Vite + TypeScript ohne Frontend-Framework, three.js für die Spiele, WebGL 2 und ein Web Worker für den Ballon-Loader, GSAP für das Glas-Intro, WebAudio für jeden Ton. Schriften liegen lokal (`@fontsource`, `public/fonts/`). Es werden keine externen Skripte geladen.

**Mehrseiten-Build ohne Router** (`vite.config.ts`): Die Tabelle `PAGES` ordnet jeder URL einen Ordner unter `pages/` zu. Daraus entstehen die Rollup-Eingänge. Das Plugin `page-urls` verschiebt die gebauten Seiten nach `dist/<name>.html`, und `site-routes` bildet dieselben Routen für `npm run dev` und `npm run preview` nach. Auf Vercel übernehmen `cleanUrls` und eine Weiterleitung in `vercel.json` diese Aufgabe.

**Hash-Routing mit Lazy-Import** (`pages/saos/saos-entry.ts`): Die Variante wird einmal beim Laden aus dem Hash bestimmt und per `import()` nachgeladen. So kommen nur der Code und das CSS dieser Variante. Ein neuer Hash lädt die Seite neu, damit das Gate erneut prüft.

**Passwort-Gate** (`pages/saos/dev-gate.ts`): Das Repo ist öffentlich, also steht kein Passwort im Code, nur ein Hash. Die Eingabe wird vereinheitlicht, mit SHA-256 über `crypto.subtle` gehasht und verglichen. Erst danach wird der Seitencode geladen. Ohne `crypto.subtle` (kein HTTPS) bleibt die Seite im Build zu. Der Browser merkt sich die Freischaltung in `localStorage`. Der Kommentar im Code sagt es selbst: Das Gate hält Besucher fern, aber niemanden, der es darauf anlegt. Die Assets unter `public/` sind ohnehin direkt abrufbar.

**„Hinter dir“** (`src/games/horror/`, ca. 4.200 Zeilen): ein First-Person-Spiel auf three.js. Zuerst ein Labyrinth, das bei jedem Start neu entsteht: ein gewundener Pfad per Tiefensuche (`horror-maze.ts`). Dann Hallen mit Zombies und ein Boss, am Ende ein Spiegel.
- Licht kommt nur von einem Spotlight (die Taschenlampe) mit kurzer Schattenkamera. Nebel verdeckt alles ab etwa 15 m. Wände, Böden und Stufen sind je ein `InstancedMesh`.
- Die Auflösung passt sich der Bildrate an: Unter 48 fps sinkt die Pixel-Ratio, über 57 fps steigt sie wieder. `#low` erzwingt niedrige Qualität, `#fps` blendet Statistiken ein.
- Alle Töne werden mit WebAudio erzeugt, Dateien gibt es keine. Zwei HRTF-Panner geben die Richtung: eins für „das hinter dir“, eins direkt hinter dem Kopf für Flüstern (`horror-audio.ts`).
- Figuren bewegen sich nur, solange man nicht hinsieht (`horror-figures.ts`). Staub, Ratten und Tropfen sind reine Deko (`horror-life.ts`). Die Wald-Arena wird prozedural gezeichnet, ohne Modelldateien (`horror-forest.ts`).
- Waffen und Monster sind Daten: `horror-arsenal.ts` und `horror-bestiary.ts`. Fehlende Animationen werden im Code ersetzt (Hüpfen, Gleiten, Umkippen). Die Schädel-Projektile des Bosses nutzen das CT-Schädelmodell (`src/ct/parts.ts`). Es liegt als eigenes gzip-Binärformat vor und wird per `DecompressionStream` entpackt (`src/projects/widgets/renderer-models/cranium.ts`).
- Gesteuert wird am Desktop mit Pointer Lock, auf Touch-Geräten mit Touch-Steuerung, Vollbild und Querformat.

**Fatty** (`src/games/fatty/fatty.ts`): Wischt man mit dem Cursor durch die Figur, ist das eine Ohrfeige, je schneller, desto härter. Das Wackeln steckt komplett im Vertex-Shader nach dem Skinning. Er wird per `onBeforeCompile` in das three.js-Material eingehängt:
- Fett-Klumpen (Bauch, Brust, Oberarme …) sind gedämpfte Federn auf ihren Knochen.
- Jeder Schlag startet eine abklingende Welle vom Trefferpunkt aus (bis zu acht gleichzeitig).
- Eine Maske je Vertex aus den Bone-Gewichten bestimmt, wie stark eine Stelle mitschwingt.
- Verschoben wird bewusst nie entlang der Vertex-Normalen, sonst reißt das Mesh an UV-Nähten auf.
- Die Stimme ist synthetisch: Formant-Filter auf einem tiefen Brummen.

**Ballon-Loader** (`src/intro/balloon-loader.ts`, `balloon-field.worker.ts`): vier Folienballons vor einem Spiegel, aufgepumpt mit dem echten Ladefortschritt. Wenn sie voll sind, platzen sie. Die Form jedes Buchstabens berechnet ein Worker. Er löst eine Poisson-Gleichung in der Glyphen-Maske und erhält so die Höhe der Membran. Das Aussehen entsteht in einem einzigen Fragment-Shader, die Fetzen auf einem 2D-Canvas darüber. Ohne WebGL 2 oder bei `prefers-reduced-motion` springt das ältere Glas-Intro ein (`saos-intro.ts`). Dessen Bruchmuster ist fest vorberechnet, GSAP bewegt nur 21 Divs.

**`/notHosted`** ist eine statische Seite mit Inline-Skript: Mandanten-Tabs, Screenshots in einem `<dialog>`-Bild-Viewer, Videos und der Anfragetext. Kopieren geht über die Clipboard-API, sonst wird der Text markiert.

**Geteilte Reste aus kev.dev:** `src/core/viewport.ts` (LITE-Erkennung, hier nur noch für den Ballon-Loader), `src/i18n/` (UI-Texte des Loaders) und `pages/me/tokens.css` + `base.css` (Stil der Versionsliste).

## Pros / Cons

**Pro**
- Kein Framework und wenige Abhängigkeiten (gsap, three, Schriften). Die Versionsliste lädt kein JavaScript-Framework, und die Spiele laden erst nach dem Gate.
- Jede Variante unter `/saos` ist ein eigener Chunk (`horror` 113 kB, `fatty` 26 kB, `balloon-page` 125 kB, ohne gzip). Wer das Horrorspiel öffnet, lädt nichts von Fatty.
- Die Spiele sind auf schwache Geräte ausgelegt: adaptive Pixel-Ratio, ein einziges Schattenlicht, Instancing, Nebel als Sichtgrenze, Schwerarbeit im Worker statt im Hauptthread.
- Keine Audiodateien. Jeder Ton ist synthetisch, das spart Downloads und Lizenzfragen.
- Das Gate ist ehrlich: kein Klartext im öffentlichen Repo, und ohne `crypto.subtle` bleibt es zu. Der Code beschreibt seine eigenen Grenzen.

**Contra**
- Das Gate ist nur clientseitig. Code und Assets sind öffentlich, es schützt also nichts Geheimes.
- Der gemeinsame three.js-Chunk (`SkeletonUtils`) ist 615 kB groß (157 kB gzip), Vite warnt beim Build.
- Das CSS der schlichten Versionsliste wiegt 214 kB (73 kB gzip), weil `tokens.css` alle `@font-face`-Regeln von Dela Gothic One und Noto Sans JP mitbringt. Dank `unicode-range` lädt der Browser nur die nötigen Schriftdateien, das CSS selbst bleibt trotzdem groß.
- `public/` (38 MB) enthält Dateien, die hier niemand mehr lädt: die Renderer-Modelle `public/models/*.bin` (rund 5 MB) und die `mobile/`-Screenshots (rund 1,6 MB). Sie stammen aus dem Monorepo.
- Weitere Lücken:
  - keine Tests und kein Smoke-Test, die einzige Prüfung ist `tsc` im Build
  - keine CSP und keine Security-Header in `vercel.json`
  - Inline-Skripte in `/legacy` und `/notHosted`
  - Das Glas-Intro beachtet `prefers-reduced-motion` nicht.
  - Der `hashchange`-Listener in `saos-entry.ts` hängt erst nach dem Gate. Solange die Passwortmaske offen ist, ändert ein neuer Hash nichts.
- `NOTICE.md` ist teilweise veraltet: Es nennt Schriften unter `public/fonts/ui/`, von denen nur Courier Prime vorhanden ist, und Renderer-Modelle, die es hier nicht gibt. Einige Quell-URLs fehlen noch (TODO).

## Lokal starten

```sh
npm install
npm run dev      # Vite-Dev-Server, / leitet auf /legacy
npm run build    # tsc (nur Typprüfung) + vite build nach dist/
npm run preview  # dist/ mit denselben Routen ausliefern
```

Das Gate braucht `crypto.subtle`, also HTTPS oder `localhost`. Im Dev-Server über das LAN (z. B. vom Handy) ist es abgeschaltet.

## Herkunft

Am 2026-12-02 aus dem Monorepo [Saos-EBB/kev.dev](https://github.com/Saos-EBB/kev.dev) herausgelöst (archiviert), die Git-History ist erhalten. Die alte Adresse kev-dev-gamma.vercel.app leitet nur noch weiter.

| Repo | Live | Inhalt |
|---|---|---|
| [kev-me](https://github.com/Saos-EBB/kev-me) | https://kev-me.vercel.app | aktuelle Seite `/me`, `/mockup`, `/links`, Impressum, Datenschutz |
| [kev-less](https://github.com/Saos-EBB/kev-less) | https://kev-less.vercel.app | `/lessAdhd` (Scroll-Portfolio), `/lessLab` |
| [kev-ct](https://github.com/Saos-EBB/kev-ct) | https://kev-ct.vercel.app | `/ct-look` (Kopf-CT) |
| [kev-active](https://github.com/Saos-EBB/kev-active) | https://kev-active.vercel.app | `/adhdActivated` |
| [kev-adhdlab](https://github.com/Saos-EBB/kev-adhdlab) | https://kev-adhdlab-saos.vercel.app | `/adhdLab`, `/tryout` |
| kev-legacy (dieses Repo) | https://kev-legacy-saos.vercel.app | `/legacy`, `/saos`, `/notHosted` |
| [YourBrand](https://github.com/Saos-EBB/YourBrand/tree/main/concept-page) | https://yourbrand-concept.vercel.app | YourBrand-Plattformkonzept (Ordner `concept-page`) |

## Lizenz

Alle Rechte vorbehalten, siehe [`LICENSE`](LICENSE): Lesen und lokal ausführen, um die Arbeit zu beurteilen, ist erlaubt, alles andere nur mit schriftlicher Erlaubnis. Fremde Bestandteile (three.js, GSAP, Schriften, 3D-Modelle für die Spiele) behalten ihre eigenen Lizenzen. Die Liste steht in [`NOTICE.md`](NOTICE.md).
