# Duel Arcade

Twelve 2-player, same-screen games. Every game starts by asking: **vs Bot** (Easy / Hard) or **2 Players**. The shared chooser lives in `js/mode.js`. Plain HTML/CSS/JS — no build step, no dependencies.

| Game | Controls |
|---|---|
| Ultimate Tic-Tac-Toe | Click / tap |
| Dots & Boxes | Click / tap (board size 3×3 to 7×7) |
| Light Cycles | P1 `WASD`, P2 arrow keys, `Space` to start; on-screen pads on touch devices |
| Air Hockey | Multi-touch or mouse drag on your half; P1 `WASD`, P2 arrow keys |
| Connect Four | Click / tap, or keys `1`–`7` |
| Reversi | Click / tap |
| Hex | Click / tap (7, 9 or 11 board, swap rule) |
| Tank Duel | P1 `WASD` + `Space`, P2 arrows + `Enter` |
| Quick Draw | P1 `A`, P2 `L`, or tap your half |
| Mancala | Click / tap a pit |
| Battleship | Click / tap; pass-and-play |
| Sumo Ring | P1 `WASD` + `Space`, P2 arrows + `Enter`; touch: drag your half, tap to charge |

## Deploy to Netlify

**Drag and drop:** go to https://app.netlify.com/drop and drop this whole folder (or the zip).

**CLI:**
```bash
npm i -g netlify-cli
netlify deploy --prod --dir .
```

**Git:** push this folder to a repo, then "Add new site → Import from Git" in Netlify. No build command; publish directory is `.` (already set in `netlify.toml`).

## Run locally
Open `index.html` directly, or `python3 -m http.server` and visit http://localhost:8000.
