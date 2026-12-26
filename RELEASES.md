# Releases

Ready-to-publish release notes for GitHub Releases. To cut a new release automatically with a downloadable standalone game bundle:

```bash
git tag v1.0.0
git push origin v1.0.0
```

The `.github/workflows/release.yml` workflow will automatically package `index.html`, `wheel-menu-demo.html`, `README.md`, `CHANGELOG.md`, and `LICENSE` into `gran-circuit-4-v1.0.0.zip` and publish the GitHub Release.

---

## v1.0.0 — Grand Circuit Edition

**Highlights**
- **Instant-Play GitHub Pages Launch**: Opening the GitHub Pages URL drops you straight into Gran Circuit 4 full-screen, with a built-in fullscreen button and `?autostart=1` / `?track=N` quick-launch URLs.
- **Motorsport Dark Carbon Overhaul**: Redesigned HUD, F1/GT 5-light start gantry, RPM shift-light LED strip, podium-colored position indicator, and live-road attract title screen.
- **Procedural Web Audio Engine**: Real-time RPM-tracked engine synth, tire screech, countdown tones, gear shifts, and menu ticks (`M` to mute).
- **Photo Mode Unlocked**: Launch studio Photo Mode directly from the main wheel menu and save clean PNG screenshots.
- **GNU GPL v3.0 Open Source**: Full copyleft license — fork it, mod it, add tracks, and share freely.

**Included Files in Release ZIP**
- `index.html` — Full standalone Gran Circuit 4 racing game
- `wheel-menu-demo.html` — Standalone wheel menu prototype
- `README.md` & `CHANGELOG.md` — Docs and version history
- `LICENSE` — GNU General Public License v3.0
