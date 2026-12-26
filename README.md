<p align="center">
  <img src="screenshots/race-night-city.png" alt="Gran Circuit 4 — Night City Race Gameplay" width="100%">
</p>

<h1 align="center">GRAN CIRCUIT 4</h1>

<p align="center">
  <strong>Retro pseudo-3D HTML5 Canvas browser racer — 15 tracks, 9 cars, Career Mode, License Tests, Traffic Run, Free Drive, Dealership, Tuning, and Replay/Photo Mode.</strong>
</p>

<p align="center">
  <a href="https://h1177111.github.io/gran-circuit/"><img src="https://img.shields.io/badge/Play%20Now-GitHub%20Pages-e63946.svg?style=for-the-badge" alt="Play on GitHub Pages"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-GPLv3-161b22.svg?style=for-the-badge" alt="License: GPL v3"></a>
  <img src="https://img.shields.io/badge/Built%20With-HTML5%20Canvas%202D-161b22.svg?style=for-the-badge" alt="HTML5 Canvas 2D">
  <img src="https://img.shields.io/badge/Release-v1.0.0-ffb703.svg?style=for-the-badge" alt="Release v1.0.0">
</p>

---

## Play in Your Browser

Open **[h1177111.github.io/gran-circuit](https://h1177111.github.io/gran-circuit/)** to jump straight into the game — full-screen, no install, zero dependencies.

- Quick launch straight into a race: `?autostart=1`
- Jump directly to a specific track (`0`–`14`): `?track=12`

### Run Locally
Double-click `index.html` in any browser, or run the local dev server:

```bash
npm install
npm run dev
```

### Enable GitHub Pages (One-Time Setup)
If the **Deploy GitHub Pages** action says `Get Pages site failed`, turn Pages on once in your repo:
1. Open **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Re-run the **Deploy GitHub Pages** workflow (or push a new commit).

---

## Actual In-Game Screenshots

<p align="center">
  <img src="screenshots/wheel-menu.png" alt="Gran Circuit 4 Wheel Menu" width="49%">
  <img src="screenshots/race-coastal.png" alt="Gran Circuit 4 Coastal Circuit" width="49%">
</p>
<p align="center">
  <img src="screenshots/race-snow.png" alt="Gran Circuit 4 Alpine Snow Circuit" width="49%">
  <img src="screenshots/race-night-city.png" alt="Gran Circuit 4 Night City Circuit" width="49%">
</p>

---

## Game Modes

| Mode | Description |
| :--- | :--- |
| **Race** | Pick any of 15 tracks across 5 zones, set Difficulty, Traction Control, and Grid Position (P1–P7), and race 6 AI opponents over 3 laps. |
| **Career** | Progress across 5 unlockable regions, earn championship zone points, win prize credits, and unlock prize cars. |
| **License Tests** | 5 timed driving trials (**B-1** through **IB-1**) with Bronze, Silver, and Gold target times. |
| **Free Drive** | Endless open road cycling through all 5 zones with a full day-to-night headlight cycle. |
| **Traffic Run** | Endless, Time Trial, and Two-Way highway weaving with near-miss combo multipliers. |
| **Dealership & Garage** | 9 buyable cars across 3 manufacturers (**Veloce Motors**, **Kestrel Works**, **Orion Automotive**). |
| **Tuning Shop** | 6 upgrade categories (**Engine, Tyres, Brakes, Suspension, Weight, Turbo**), 3 stages each. |
| **Replay & Photo Mode** | Chase, TV, and Hood replay cameras plus free-angle PNG photo capture. |

---

## 5 Zones · 15 Circuits

- **Coastal** (`Clear`) — Coast Loop · Harbor Sprint · Cape Dash
- **Forest** (`Clear`) — Pine Valley · Moss Circuit · Timber Loop
- **Desert** (`Sunset`) — Canyon Run · Dune Rally · Salt Flats
- **Snow** (`Snowfall`) — Alpine Pass · Frozen Lake · Ice Ridge
- **Night City** (`Midnight`) — Neon Loop · Downtown GP · Skyline Run

---

## Cars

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
| **Gas / Brake** | `W` / `S` or `↑` / `↓` | On-screen `GAS` / `BRAKE` pedals |
| **Steer** | `A` / `D` or `←` / `→` | On-screen `◀` / `▶` buttons |
| **Handbrake** | `Space` | `BRAKE` pedal |
| **Manual Shift** | `Q` (Down) / `E` (Up) | On-screen `−` / `+` paddles |
| **Mute Audio** | `M` | Top-right `SFX` button |
| **Pause / Back** | `P` / `Esc` | Top-right `❚❚` button |
| **Replay / Camera / Photo** | `V` / `C` / `F` | On-screen toolbar |

---

## Releases

See [`CHANGELOG.md`](CHANGELOG.md) and [`RELEASES.md`](RELEASES.md). Push a version tag to trigger `.github/workflows/release.yml` and automatically build a downloadable ZIP release:

```bash
git tag v1.0.0
git push origin v1.0.0
```

---

## License — GNU GPL v3.0

Licensed under the **GNU General Public License v3.0** ([`LICENSE`](LICENSE)). Everyone is free to use, study, mod, fork, and redistribute the code under GPLv3.
