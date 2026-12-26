# Changelog

All notable changes to **Gran Circuit 4** are documented in this file.

## [1.0.0] — 2026-12-26 (Grand Circuit Edition)

### Added
- **Instant-Play GitHub Pages Entry (`index.html`)**: Opens directly into Gran Circuit 4 full-screen with a live attract road, inline SVG racing crest, `Start Engine` & `Quick Race` actions, fullscreen toggle, and `?autostart=1` / `?track=N` deep-link support.
- **Procedural Web Audio Motorsport Synthesizer**: Live RPM- and gear-mapped engine synthesis, tire drift screech, F1 countdown beeps, gear-shift transients, and menu wheel audio ticks (toggleable with `M` or Options).
- **F1 / GT Start Lights Gantry & RPM Shift-Light LED Strip**: Sequential 5-pod start lights during countdown and progressive green/amber/redline LED shift indicator above the tachometer.
- **Direct Wheel Menu Photo Mode**: Unlocked `PHOTO MODE` directly on the main wheel hub.
- **GitHub Repository Polish & Automation**: Added GNU GPL v3.0 `LICENSE`, artwork-rich `README.md`, `RELEASES.md`, `.github/workflows/pages.yml` (auto GitHub Pages deploy), `.github/workflows/release.yml` (auto release ZIP packaging), and issue templates.

### Changed
- Switched default game theme to **Dark Carbon Motorsport** (`#080b10` surfaces, racing crimson `#e63946` accents, `Barlow Condensed` + `JetBrains Mono` typography).
- Added podium color coding (`P1` gold, `P2` silver, `P3` bronze) on race position telemetry.
- Hardened input release on window blur and tab visibility changes.

## [0.9.0] — 2026-11-18 (License Trials & Replay Studio)

### Added
- **5 License Tests (`B-1` to `IB-1`)** with Gold, Silver, and Bronze target times and credit prizes.
- **Multi-Camera Replay System** (Chase Cam, TV Cam, Hood Cam) with pause/resume.
- **Photo Mode** with free camera panning, elevation, zoom, and PNG download.
- **Mobile On-Screen Touch Controls** with multi-touch steering, pedals, and manual shift paddles.

## [0.5.0] — 2026-10-04 (Career, Showroom & Highway Modes)

### Added
- **5-Zone Career Mode** with championship finals, zone points, and unlockable prize cars.
- **Dealership & Garage** featuring 9 cars across Veloce Motors, Kestrel Works, and Orion Automotive.
- **6-Part Tuning Shop** (Engine, Tyres, Brakes, Suspension, Weight Reduction, Turbo — 3 stages each).
- **Free Drive** endless highway with seamless zone transitions and full day/night headlight cycle.
- **Traffic Run** highway survival (Endless, Time Trial, Two-Way) with close-pass combos.

## [0.1.0] — 2026-09-10 (Prototype)

### Added
- Initial pseudo-3D OutRun/GT road projection engine, 6-speed gearbox, AI opponents, corner braking boards, and circular wheel menu prototype (`wheel-menu-demo.html`).
