# 🩺 MedEx-AI (MedExplain AI)

### Your lab report, translated into human.

Lab reports are written for clinicians, not for the person whose name is on them — rows of abbreviations, values, and reference ranges that are easy to misread and easier to worry about. **MedEx-AI** lets you upload a lab report (PDF or image) and turns it into plain-language explanation cards: what each test measures, why your value matters, whether it sits inside the reference range, and the specific questions worth asking your doctor. Upload reports over time and it also charts how your values trend across visits.

> ⚠️ **Medical disclaimer:** MedEx-AI is an educational tool, **not a substitute for professional medical advice, diagnosis, or treatment**. AI explanations can be incomplete or wrong. Always discuss your results with a qualified healthcare professional, and never delay care because of anything this app says.

---

## ✨ What It Does

- **Upload a report** — PDF, JPG, JPEG, PNG, BMP, or TIFF, via a drag-and-drop upload zone.
- **Automatic extraction** — text is pulled from PDFs with PyMuPDF; images are transcribed with Gemini Vision. Test parameters (name, value, unit, reference range) are then parsed from the text, with a Gemini-based extraction fallback when pattern matching finds nothing.
- **Plain-language explanation cards** — for every parameter: a simple meaning (analogy included where it helps), why the value matters in context, a **normal / borderline / abnormal** status badge, and 2–3 concrete questions to ask your doctor.
- **Guardrailed AI** — the explanation prompt explicitly forbids diagnosis, medication, and treatment advice, and frames all guidance as questions for your doctor. If the AI call fails, the backend falls back to basic rule-based explanations instead of breaking.
- **Report history** — every uploaded report is saved and can be reopened from the History page.
- **Trends over time** — the Profile page charts each parameter across your reports (Recharts), with reference-range context and a stable / up / down direction indicator.
- **Google sign-in** — NextAuth with a Google provider for the login flow.
- **Demo data out of the box** — on startup the backend seeds a demo user with three mock historical reports, so History and Trends have something to show immediately. Sample reports (`Test_CBC_Report.pdf`, `Test_CMP_Report.pdf`, `Test_Lipid_Profile.pdf`) sit at the repo root for trying the upload flow.

---

## 🔄 How It Works

```
 Upload (PDF/image)
        │
        ▼
 Text extraction ── PyMuPDF for PDFs · Gemini Vision for images
        │
        ▼
 Parameter parsing ── regex patterns for common panels (CBC, lipid, thyroid…)
        │              └─ Gemini extraction fallback if no parameters match
        ▼
 AI explanation ── Gemini returns structured JSON per parameter
        │           (meaning · why it matters · status · doctor questions)
        ▼
 SQLite storage ── Report + Parameter rows via SQLAlchemy
        │
        ▼
 Results cards · History · Trend charts
```

The split is deliberate: deterministic code handles extraction and storage, and the LLM is only trusted with the part it's good at — explaining — under a prompt that keeps it educational.

---

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 16, React 19, TypeScript, Tailwind CSS 4, Framer Motion |
| Charts | Recharts |
| Auth | NextAuth (Google provider) |
| Backend | FastAPI + Uvicorn (Python) |
| Database | SQLite via SQLAlchemy |
| Extraction | PyMuPDF (PDF text), Gemini Vision (image transcription) |
| AI explanations | Google Gemini (`gemini-flash-latest`) |

---

## 🗂️ Project Structure

```
MedEx-AI/
├── PRD.md                        # Product requirements the app was built from
├── Test_CBC_Report.pdf           # Sample reports for trying the upload flow
├── Test_CMP_Report.pdf
├── Test_Lipid_Profile.pdf
├── backend/
│   ├── main.py                   # FastAPI app, CORS, router registration, seeding
│   ├── extraction.py             # PDF/image text extraction + parameter parsing
│   ├── ai_explain.py             # Gemini explanation engine + rule-based fallback
│   ├── models.py                 # SQLAlchemy models: User, Report, Parameter
│   ├── database.py               # SQLite engine/session setup
│   ├── seed.py                   # Demo user + 3 mock historical reports
│   ├── requirements.txt
│   └── routers/
│       ├── upload.py             # POST /api/upload
│       ├── reports.py            # GET  /api/reports, /api/reports/{id}
│       └── trends.py             # GET  /api/trends
└── frontend/
    └── src/
        ├── app/                  # Pages: home/upload, results/[id], history,
        │                         # profile (trends), login, about, how-it-works
        └── components/           # UploadZone, ParameterCard, StatusBadge,
                                  # TrendChart, Header/Footer, …
```

### API at a glance

| Endpoint | What it does |
|---|---|
| `POST /api/upload` | Upload a report; returns extracted parameters with explanations |
| `GET /api/reports` | List saved reports, newest first |
| `GET /api/reports/{id}` | One report with all its parameters and explanations |
| `GET /api/trends` | Per-parameter values across reports, with trend direction |
| `GET /api/health` | Health check |

---

## ▶️ Getting Started

You'll need **Python 3.10+**, **Node.js 20+**, and a **Google Gemini API key**.

### 1. Backend (FastAPI, port 8000)

```bash
cd backend
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
```

Create `backend/.env` (never commit this file):

```env
GEMINI_API_KEY=your_gemini_api_key
# Optional: comma-separated frontend origins allowed by CORS
# (defaults to http://localhost:3000)
FRONTEND_ORIGIN=http://localhost:3000
```

Then run it **from inside `backend/`** (the modules import each other directly):

```bash
uvicorn main:app --reload --port 8000
```

On first startup this creates the SQLite database and seeds the demo user with three mock reports. Check it's alive at `http://localhost:8000/api/health`.

### 2. Frontend (Next.js, port 3000)

```bash
cd frontend
npm install
```

Create `frontend/.env.local` (never commit this file):

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
GOOGLE_ID=your_google_oauth_client_id
GOOGLE_SECRET=your_google_oauth_client_secret
NEXTAUTH_SECRET=a_long_random_secret
```

`NEXT_PUBLIC_API_URL` defaults to `http://localhost:8000` if unset. The Google credentials power the NextAuth sign-in; `NEXTAUTH_SECRET` is what NextAuth expects in production.

```bash
npm run dev
```

Open `http://localhost:3000`, upload one of the sample PDFs from the repo root, and you'll land on the explanation cards. History and the trends view on the Profile page fill in as reports accumulate.

---

## 🔒 Privacy Notes

Health data deserves honesty about where it goes:

- Uploaded files are saved on the backend under `backend/uploads/`, and extracted values plus explanations are stored in a local SQLite database.
- Report text/images are sent to the **Google Gemini API** for transcription and explanation.
- This is a student/hackathon project: it is **not HIPAA-compliant**, has no encryption-at-rest story, and shouldn't be used with real patient data in production as-is. Use the sample PDFs to explore it.

---

## 🚧 Limitations & Future Work

Known limits of the current implementation:

- **Single demo user** — uploads, history, and trends are all tied to the seeded demo user (`user_id=1`); Google sign-in exists in the frontend but isn't yet wired to per-user data on the backend.
- **Parsing is pattern-based** — common panels (CBC, lipid profile, thyroid, glucose, kidney/liver markers…) parse well, but unusual lab formats can be missed; the Gemini fallback helps, yet extraction quality varies.
- **Trends group by exact parameter name** — the same test reported under slightly different names across labs won't be merged.
- **No report deletion or export yet.**

Planned next steps:

- [ ] Wire NextAuth identity through to the backend for real per-user reports
- [ ] Normalise parameter names/units so trends merge across labs
- [ ] Delete/export reports (including a printable "questions for my doctor" sheet)
- [ ] Stronger privacy: file cleanup after processing, encrypted storage, clear data-retention controls
- [ ] Broader format support and confidence flags on extracted values

---

## 📄 License

MIT — see [LICENSE](LICENSE).

## 👤 Author

**Keshav Dhoopar**
B.Tech, Artificial Intelligence & Data Science

*Understand the report. Ask better questions. Worry less.* 🩺
