<p align="center">
  <img src="src/assets/images/hero_gran_circuit_1798291671382.jpg" alt="Gran Circuit 4 Hero Artwork" width="100%">
</p>

<h1 align="center">GRAN CIRCUIT 4</h1>

<p align="center">
  <strong>Open-source pseudo-3D grand touring browser racer — 15 circuits, 9 tunable cars, Career Mode, License Trials, Traffic Run, Free Drive, and Replay/Photo Studio.</strong>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-GPLv3-e63946.svg?style=for-the-badge" alt="License: GPL v3"></a>
  <img src="https://img.shields.io/badge/Engine-HTML5%20Canvas%202D-161b22.svg?style=for-the-badge" alt="HTML5 Canvas 2D">
  <img src="https://img.shields.io/badge/Audio-Web%20Audio%20Synth-161b22.svg?style=for-the-badge" alt="Web Audio API">
  <img src="https://img.shields.io/badge/Release-v1.0.0-ffb703.svg?style=for-the-badge" alt="Release v1.0.0">
</p>

---

## Play Online (Instant-Play GitHub Pages)

Opening the GitHub Pages URL goes **straight into Gran Circuit 4** (`index.html`) — full-screen, instant play in the browser with no extra landing page in the way. You can also jump straight into a race via `?autostart=1` or pick any circuit via `?track=0`–`14`.

### Enable GitHub Pages in 3 Clicks
1. Go to your repository **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to `main` (or run the **Deploy GitHub Pages** workflow). Your playable game goes live automatically!

### Play Locally (Zero Build Required)
Double-click `index.html` in any modern browser, or run the local dev server:

```bash
npm install
npm run dev
```

---

## Game Modes

| Mode | What You Do |
| :--- | :--- |
| **Quick Race** | Pick any of 15 circuits across 5 zones, set Difficulty, Traction Control, and Starting Grid (P1–P7), and battle 6 AI rivals over 3 laps. |
| **Career Mode** | Progress across 5 unlockable regions, rack up championship zone points, earn prize credits, and win exclusive championship cars. |
| **License Tests** | 5 strict driving trials (**B-1** through **IB-1**) with Bronze, Silver, and Gold medal targets and prize payouts. |
| **Free Drive** | An endless open road that smoothly shifts through all 5 biomes with a full day-to-sunset-to-night headlight cycle. |
| **Traffic Run** | High-speed highway survival (**Endless**, **Time Trial**, **Two-Way**). Thread close passes at 240 km/h to stack combo multipliers. |
| **Dealership & Garage** | Spend earned credits across 3 manufacturers (**Veloce Motors**, **Kestrel Works**, **Orion Automotive**) with 9 distinct cars. |
| **Tuning Shop** | Upgrade **Engine, Tyres, Brakes, Suspension, Weight Reduction, and Turbo** (3 stages each) with real physics multipliers. |
| **Replay & Photo Mode** | Rewatch races in Chase, TV, or Hood cameras, pause at any corner, frame custom angles, and export clean PNG snapshots. |

---

## 5 Zones · 15 Circuits

<p align="center">
  <img src="src/assets/images/zone_night_city_1798291670427.jpg" alt="Night City Expressway" width="49%">
  <img src="src/assets/images/zone_alpine_snow_1798291672001.jpg" alt="Alpine Snow Pass" width="49%">
</p>

- **Coastal** (`Clear`) — Coast Loop · Harbor Sprint · Cape Dash
- **Forest** (`Clear`) — Pine Valley · Moss Circuit · Timber Loop
- **Desert** (`Sunset`) — Canyon Run · Dune Rally · Salt Flats
- **Snow** (`Snowfall`) — Alpine Pass · Frozen Lake · Ice Ridge
- **Night City** (`Midnight`) — Neon Loop · Downtown GP · Skyline Run

---

## Manufacturer Showroom

<p align="center">
  <img src="src/assets/images/showroom_garage_1798291672166.jpg" alt="Showroom Prototype" width="100%">
</p>

| Manufacturer | Model | Price | Power | Weight | Handling | Grip |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: |
| **Veloce Motors** | Piccio | Cr. 6,800 | 40 | 42 | 46 | 44 |
| **Veloce Motors** | Rondine | Cr. 9,500 | 48 | 50 | 52 | 50 |
| **Veloce Motors** | Falco GT | Cr. 16,500 | 62 | 58 | 60 | 58 |
| **Kestrel Works** | Merlo S | Cr. 11,800 | 54 | 52 | 58 | 56 |
| **Kestrel Works** | Sparviero | Cr. 21,000 | 70 | 62 | 66 | 62 |
| **Kestrel Works** | Alba RS | Cr. 38,000 | 82 | 68 | 74 | 70 |
| **Orion Automotive** | Quasar | Cr. 13,500 | 60 | 66 | 54 | 52 |
| **Orion Automotive** | Eclisse GT-R | Cr. 45,000 | 88 | 72 | 72 | 74 |
| **Orion Automotive** | Nova LM | Cr. 62,000 | 100 | 78 | 82 | 84 |

---

## Controls

| Action | Keyboard | Mobile / Touch |
| :--- | :--- | :--- |
| **Accelerate / Brake** | `W` / `S` or `↑` / `↓` | On-screen `GAS` / `BRAKE` pedals |
| **Steer** | `A` / `D` or `←` / `→` | On-screen `◀` / `▶` buttons |
| **Handbrake / Drift** | `Space` | `BRAKE` pedal |
| **Manual Shifting** | `Q` (Down) / `E` (Up) | On-screen `−` / `+` paddles |
| **Toggle Engine Audio** | `M` | Top-right `SFX` button |
| **Pause / Back** | `P` / `Esc` | Top-right `❚❚` button |
| **Replay / Camera / Photo** | `V` / `C` / `F` | On-screen toolbar |

---

## Releases & Versioning

See [`CHANGELOG.md`](CHANGELOG.md) for the full version history and [`RELEASES.md`](RELEASES.md) for release notes and automated GitHub Release tagging instructions:

```bash
git tag v1.0.0
git push origin v1.0.0
```

Pushing any `v*` tag triggers `.github/workflows/release.yml`, which automatically packages a downloadable standalone ZIP bundle and creates a GitHub Release.

---

## License — GNU GPL v3.0

Gran Circuit 4 is free, open-source software licensed under the **GNU General Public License v3.0** (`LICENSE`).
Fork it, mod it, add new tracks or cars, study the pseudo-3D road projection math, or remix it however you want — just keep your modifications open under GPLv3.
