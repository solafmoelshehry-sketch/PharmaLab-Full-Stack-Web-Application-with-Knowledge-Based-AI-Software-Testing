# PharmaLab – Interactive 3D Pharmaceutical Virtual Laboratory & Learning Platform

## Overview
PharmaLab is a full-stack web-based 3D interactive pharmaceutical virtual laboratory and educational simulation platform designed for pharmacy students.

## Architecture
- **Frontend:** HTML5, CSS3 (Modern Clinical UI), Vanilla ES6 Modules, Three.js (r128) with OrbitControls & First-Person WASD + Mouse Look Navigation, Raycasting, and HTML5 Canvas Charts.
- **Backend:** Node.js + Express.js REST API (`server/server.js`) with persistent JSON database (`data/pharmalab_db.json`) structured for seamless SQLite/PostgreSQL migration, plus automatic browser `localStorage` fallback if opened statically.

## Included Modules
1. **Authentication & Student Profile:** Multi-student accounts, persistent session, student ID, progress metrics.
2. **Dynamic Dashboard:** Real-time computed stats (completed/remaining experiments, average score, lab time, last experiment, overall progress, recent results, recommended next experiment).
3. **3D Virtual Laboratory (Three.js):**
   - Full realistic clinical lab room with tiled floor, laboratory benches, shelving, windows, overhead lighting, and wall signage.
   - **4 Interactive Workstations:** Weighing Station, Solution Preparation Station, Formulation Station, Quality Control Station.
   - **20+ Distinct 3D Equipment Models:** Analytical Balance, Digital Balance, Weighing Boats, Spatulas, Beakers, Graduated Cylinders, Volumetric Flasks, Stirring Rods, Magnetic Stirrer, Hot Plate, Mortar & Pestle, Funnels, Pipettes, Test Tubes, Petri Dishes, Cream Mixer, Tablet Disintegration Apparatus, Dissolution Testing Apparatus, Reagent Bottles, Storage Containers.
   - **Dual Navigation Modes:** Orbit / Exploration Mode & First-Person Walk Mode (`WASD` movement, mouse look, `E` key workstation interaction, room & bench collision bounds).
4. **Unified Experiment Engine & 6 Full Interactive Practical Simulations:**
   - **Exp 1:** Powder Weighing (Target 2.50 g ±0.05 g, Tare, gradual +/- dosing, overweight/underweight/invalid procedure detection).
   - **Exp 2:** Solution Preparation (Concentration/volume calculation, weighing, dissolving, volumetric flask transfer, meniscus dilution).
   - **Exp 3:** Cream Emulsion Preparation (Aqueous & oil phase prep, dual heating to 70°C, phase addition, emulsification visual state & viscosity).
   - **Exp 4:** Suspension Preparation (Trituration in mortar & pestle, levigation/wetting, suspending agent addition, geometric dilution, sedimentation stability).
   - **Exp 5:** Tablet Disintegration Test (USP medium 37°C ±0.5°C, live timer, visual tablet breakup stages, pharmacopoeial pass/fail evaluation).
   - **Exp 6:** Dissolution Testing (USP Apparatus II paddle, timed sampling intervals, % drug release curve plotted live, Q-value acceptance check).
5. **Learning Center:** 9 structured pharmaceutical modules with theory, formulas, equipment guides, and interactive self-assessment quizzes.
6. **My Reports & Analytics:** Complete attempt history, performance charts, weak-area diagnostics, and one-click CSV & Printable PDF report export.

## How to Run
```bash
npm install
npm start
```
Then open `http://localhost:3000` in your browser.
*(Note: You can also open `public/index.html` directly via VS Code Live Server; the data layer automatically falls back to browser `localStorage` when the Node server is offline.)*

## Software Verification & Testing
The project includes automated verification tests under `test/`.

```bash
npm install
npm test
```

Run only unit tests with `npm run test:unit`, or API integration/system tests with `npm run test:api`.
The test suite uses Node.js built-in `node:test`. API tests start an isolated server and temporary JSON database so they do not overwrite the application's normal data file.

See `PharmaLab_Software_Testing_Report.docx` (provided separately) for the report draft, test cases, execution status, and defect record. Update all `Not Run` statuses and attach screenshots after executing the API tests on the team's computer.
