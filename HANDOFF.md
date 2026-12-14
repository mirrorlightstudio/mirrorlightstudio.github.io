# Handoff  (updated 2026-11-27)

How to edit and rebuild the site: see **web/README.md**. This file is where things stand.

## Graphify (standard in every project, to cut token usage)
- At the start of every session, use the Graphify knowledge graph before reading files. Query it with `/graphify` or the graphify MCP tools (`query_graph`, `get_neighbors`, `shortest_path`) and open only the files it points to.
- If `graphify-out/` is missing, build it:
  - Mac (Claude Code): `uv tool install graphifyy && graphify install` once, then run `/graphify .` in this repo
  - Claude app: run `graphify .` here, then add the MCP server `uvx --from "graphifyy[mcp]" graphify-mcp`
  - Cloud session: `pip install graphifyy`, then `graphify .`
- Rebuild the graph after big changes. `graphify-out/` is generated, so keep it out of git.

## Where things stand (2026-11-27)
- Live at https://mirrorlightstudio.github.io (GitHub Pages serves the repo root; `npm run build` in web/ writes it). Pages are prerendered plain HTML, no JS.
- **Home page:** Lumen Vault (live on Google Play + App Store), a "Coming soon" section with cards for Knuckle Highway and Doodle Disguise, the privacy policy (#privacy) and contact.
- **Game pages (Nov 27):** /knuckle-highway/ and /doodle-disguise/, one page each. All their text, features and images are in `upcoming` in web/src/ComingSoon.jsx; prerender.js writes one folder per entry and sets its title, description and og tags. Add a new upcoming game = add an entry there.
  - Knuckle Highway: image + icon from the bike-combat repo's store/ folder (web/public/img/knuckle-*). Status line "In testing on Android · iPhone next".
  - Doodle Disguise: no game art yet, so the page uses a drawn SVG (DoodleArt in ComingSoon.jsx: festival stage, doodles, one disguised as a speaker). Swap in real screenshots when they exist (the game repo mirrorlightstudio/doodle-disguise has a Shots/ folder). Bundle ID com.mirrorlightstudio.doodledisguise.
- **Privacy policy:** sections for Lumen Vault and Knuckle Highway + "All games". Doodle Disguise needs its own section before its first test build (online play, ads, analytics).
- `app-ads.txt` stays at the repo root (AdMob checks it).

- **Honkadoo (Dec 14):** not on the home page yet, but it has a privacy section (#privacy-honkadoo in App.jsx) and a delete-data page for Google Play at /honkadoo/delete-data/ (web/src/DeleteHonkadoo.jsx). When the game stores anything new online (friends, ads, stats), change both.
- **Lumen Vault section (Dec 14):** shows the 1.4 game: 6 world cards (tall-room screenshots, 780x1690), a "New in the latest update" panel (vault map + picture picker), and features for shards, boosters, leaderboards and online save. Retake the pictures when 1.5.0 is released.

## Next / open
- On a game's release: replace its "Coming soon" badge and email button with Google Play / App Store buttons, and move it into the main Games section.
- Lumen Vault's Android link uses the old published ID com.ronitgupta.lumenvault (can't change); never copy it for new games.

## Gotchas
- Links in the nav/footer are `/#games`, `/#privacy`, `/#contact` so they work from the game pages too.
- Commit author: Mirrorlight Studio <mirrorlightstudio@gmail.com>.
