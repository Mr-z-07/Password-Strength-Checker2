Password Strength Checker (JS + EMU8086 Simulation)
===================================================

Overview
- Single-page demo that scores password strength in JavaScript and mirrors the logic with an 8086 assembly simulation. Lets you compare both outputs and inspect the original `.asm` source.

Key Features
- Real-time JS checker: length, upper, lower, number, symbol, no sequential/repeated characters, color-coded strength bar, and actionable suggestions.
- EMU8086-style simulation: runs equivalent logic in JavaScript against the password buffer, printing a step-by-step analysis log.
- Comparison table: shows JS vs assembly results (score, strength, character flags) and highlights mismatches.
- Utilities: random strong password generator, show/hide password, copy or download the assembly source.

Getting Started
- Open `Projcet.html` in a modern browser (double-click or `file://` is fine).
- Needs internet to load Font Awesome icons; everything else runs locally.
- If `password.asm` cannot be fetched (e.g., `file://`), the page falls back to the inline assembly bundled in the HTML.

How to Use
- Type a password to see live strength feedback and criteria ticks.
- Click "Check Password Strength" to refresh the JS analysis.
- Click "Run EMU8086 Simulation" (or "Execute Assembly Code" under the Simulation tab) to view the assembly-style run for the current password.
- Use "Generate Strong Password" for a sample strong password; the page will analyze and simulate it automatically.
- Tabs: Simulation (assembly log + controls), Comparison (JS vs ASM table), Assembly (view/copy/download source).

Files
- `Projcet.html` — markup, inline assembly copy, and tab layout.
- `style.css` — neon/gradient UI styling and responsive layout.
- `script.js` — JS analyzer, EMU8086 simulator, DOM wiring, copy/download helpers.
- `password.asm` — original 8086 assembly source referenced by the viewer.
