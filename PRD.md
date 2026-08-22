# MedExplain AI — Product Requirements Document

**Team/Hackathon Project** | Version 1.0 | Aug 2026

---

## 1. Problem Statement

Lab and medical reports are full of clinical terminology, reference ranges, and abbreviations that ordinary patients can't interpret. This leads to:
- Anxiety from not understanding what a report means
- Missed red flags because patients don't know what's actually abnormal
- Poor doctor conversations because patients don't know what to ask
- No easy way to track how health metrics change over time across multiple visits

## 2. Solution

**MedExplain AI** is a web app where a user uploads a lab report (PDF/image), and the AI:
1. Extracts and parses the medical terms and values
2. Explains each term in plain language
3. Explains *why it matters* for the patient's health
4. Suggests specific questions to ask their doctor
5. Tracks values across multiple uploaded reports on a trends dashboard

## 3. Target Users

- Patients without a medical background who receive lab reports (blood work, lipid panels, thyroid panels, etc.)
- Caregivers managing an elderly/dependent family member's health records
- Anyone who wants a longitudinal view of their health metrics over time

## 4. Core Features (MVP for Hackathon)

### 4.1 Report Upload & Parsing
- Upload PDF or image (JPG/PNG) of a lab report
- OCR/text extraction (image) or direct text extraction (PDF)
- Parse into structured data: `{test_name, value, unit, reference_range, date}`

### 4.2 AI Explanation Engine
For each detected medical term/test, generate a card with 4 fields:
| Field | Description |
|---|---|
| **Medical Term** | e.g. "HbA1c" |
| **Simple Meaning** | Plain-English explanation of what it measures |
| **Why It Matters** | Context on the patient's actual value vs. normal range, and health implications |
| **Questions to Ask Your Doctor** | 2–3 specific, relevant questions |

- Flag abnormal values (High/Low/Critical) with a simple visual indicator (color-coded)
- Overall report summary in 2–3 plain-English sentences at the top

### 4.3 Trends Dashboard
- Once a user has 2+ reports uploaded, show a dashboard
- Line chart per test/metric (e.g. Cholesterol, Blood Sugar) plotted across report dates
- Highlight whether trend is improving, worsening, or stable
- Filter/select which metrics to view

### 4.4 Report History
- List of all uploaded reports with date and quick-view summary
- Ability to click into any past report's full explanation view

## 5. Non-Functional Requirements

- **Privacy**: Health data is sensitive — store locally/session-based for hackathon demo (no real backend PII storage unless explicitly built with auth + encryption)
- **Speed**: Explanation generation should feel near-instant (streaming response preferred)
- **Clarity**: UI should be calm, non-clinical, accessible (large text option, no jargon in UI chrome)
- **Accuracy disclaimer**: Must clearly state "Not a substitute for professional medical advice" on every explanation screen

## 6. Suggested Tech Stack

| Layer | Suggestion |
|---|---|
| Frontend | React + Tailwind CSS |
| OCR/Parsing | Tesseract.js (image) / pdf-parse or pdf.js (PDF) |
| AI Explanation | Claude API (Sonnet) via structured JSON output |
| Charts | Recharts |
| Storage (MVP) | Browser localStorage or IndexedDB (no backend needed for demo) |
| Storage (stretch) | Firebase/Supabase for persistence across sessions |

## 7. User Flow

1. Landing page → "Upload Report" CTA
2. Upload PDF/image → loading state ("Reading your report...")
3. Extracted results shown as a scrollable list of term-cards
4. Top of page: overall plain-English summary + any critical flags
5. Nav tab → "Trends" → dashboard view (only active once 2+ reports exist)
6. User can upload another report anytime → auto-added to history + trends

## 8. MVP Scope (What to Build for Demo)

**Must-have (Day 1 priority):**
- Upload → parse → explain flow for a single report (text-based PDF is easiest to start)
- 4-field explanation cards
- Basic trends chart for at least 2–3 common metrics (e.g., Glucose, Cholesterol, Hemoglobin)

**Nice-to-have (if time permits):**
- Image OCR support
- Multi-report comparison table
- PDF export of "questions to ask doctor"
- Voice readout of explanations

**Out of scope for hackathon:**
- Real user auth/accounts
- HIPAA-grade compliance/security
- EHR/hospital system integration

## 9. Success Metrics (for Demo/Judging)

- Can go from raw lab report → clear explanation in under 15 seconds
- Judges/testers can understand a report they previously couldn't
- Trends dashboard clearly shows a value improving/worsening across 2+ reports
- Clean, non-scary, trustworthy UI

## 10. Risks / Open Questions

- Lab report formats vary wildly across labs — parsing accuracy may be inconsistent (mitigate: support 1–2 common formats well rather than all formats poorly)
- AI explanations must avoid sounding like a diagnosis — needs careful prompt guardrails
- OCR accuracy on phone-photographed reports can be poor — image upload may need cropping/preprocessing UI