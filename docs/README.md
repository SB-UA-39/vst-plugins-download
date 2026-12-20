# Site

Static site for GitHub Pages, served from this `docs/` folder. No build step.

- `index.html`, `style.css`, `site.js`: the page.
- `site.js` top: Spotify track links (`TRACKS[].spotify`), the Support link (`SUPPORT_URL`, block hidden while empty).
- Download buttons find the newest release tagged `<slug>-v<version>` through the GitHub API and link its `*windows*.zip`. If the API is unavailable they fall back to the Releases page filtered by plugin.
- GeoSynth uses a drawn placeholder until a real screenshot exists (`img/`).
- Stats: visits, regions, Download clicks (`download/<slug>`) and poll votes (`want/<slug>/<platform>`) go to GoatCounter, dashboard https://kr-witchhouse.goatcounter.com. Poll options: `WANT` in `site.js`.
- `stats.html` (not linked, noindex): download counts per release file from the GitHub API.
