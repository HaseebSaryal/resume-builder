# AI Resume Builder

Build ATS-friendly resumes with AI or manually. Powered by Next.js 15, Gemini AI, and 6 professional templates.

## Features

- **AI Mode** — Fill a 6-step form, Gemini generates professional resume content
- **Manual Mode** — Drag & drop 13+ sections, full control
- **6 Templates** — Modern, Minimal, Professional, Creative, Tech, Executive
- **PDF Export** — High-quality A4 PDF download
- **Dark Mode** — Comfortable editing experience

## Setup

```bash
npm install
cp .env.example .env.local
# Add your GEMINI_API_KEY to .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Tech Stack

- Next.js 15 (App Router, JavaScript)
- Tailwind CSS v4
- Gemini API
- Zustand, Framer Motion, @dnd-kit, html2pdf.js, Lucide React, next-themes

## Environment Variables

| Variable | Description |
|----------|-------------|
| `GEMINI_API_KEY` | Google Gemini API key (server-side only) |

Without an API key, the app falls back to formatting your input data without AI enhancement.
