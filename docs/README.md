# Site

Static site for GitHub Pages, served from this `docs/` folder. No build step.

- `index.html`, `style.css`, `site.js`: the page.
- `site.js` top: Spotify track links (`TRACKS[].spotify`), the Support link (`SUPPORT_URL`, block hidden while empty).
- Download buttons find the newest release tagged `<slug>-v<version>` through the GitHub API. The main button links the zip for the visitor's system (`*windows*`, `*mac*`, `*linux*` in the asset name, Windows if missing); a Win · Mac · Linux switch under it appears when the release has more than one build. If the API is unavailable they fall back to the Releases page filtered by plugin.
- Favicon: `favicon-32.png`, `apple-touch-icon.png`, `icon-512.png` from the KR logo (plain).
- GeoSynth uses a drawn placeholder until a real screenshot exists (`img/`).
- Stats: visits, regions, Download clicks (`download/<slug>`) and clicks on the "Write me on Threads" line (`want/<slug>`) go to GoatCounter, dashboard https://kr-witchhouse.goatcounter.com.
- `stats.html` (not linked, noindex): download counts per release file from the GitHub API.
