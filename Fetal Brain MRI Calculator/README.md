# Fetal Brain MRI Biometry Calculator

Concept implementation based on `Fetal Brain MRI Calculator - Design Doc.md`.

## Run The Static Concept

```powershell
npm start
```

Open `http://127.0.0.1:5173`.

## Run With FastAPI

Python was not available in this workspace session, so this path is scaffolded but not verified here.

```powershell
py -3.11 -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn backend.main:app --reload
```

Open `http://127.0.0.1:8000`.

## Scope

The app is stateless and keeps calculations in the browser. It includes:

- Gestational age input, exam context, and grouped measurement entry.
- Z-score, percentile, expected value, and source/GA flags.
- Structured plain-text report preview with copy action.
- Differential prompt cards for the design-doc trigger rules.
- Phase 1 extension inputs for cisterna magna depth, TVA, TDPF, and CSA.

Several base normative curves are seeded placeholders because the design document identifies source papers but does not include all extractable coefficients or tables. Replace those placeholder curves in `public/js/reference-data.js` before any clinical or publication use.
