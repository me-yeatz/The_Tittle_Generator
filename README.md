# TITTLE — Malaysian PBT Plan Title & Official Letter Generator

**TITTLE** is a web-based productivity and compliance reference tool built for Malaysian architects, draughtspersons, Principal Submitting Persons (PSPs), and AEC consultants. It standardizes the preparation of **Local Authority (PBT) Building Plan Titles** and **Official Submission Letters (`Surat Rasmi`)** so project teams can eliminate punctuation errors, inconsistent uppercase formatting, and repetitive manual typing before pasting into AutoCAD, Revit, or OSC 3.0 Plus submissions.

---

## Showcase

![TITTLE Web App Showcase](docs/screenshot-showcase.jpg)

---

## The Problem & Idea

In Malaysian local authority (`Pihak Berkuasa Tempatan`) building plan submissions, every council enforces strict conventions for project title blocks (`Tajuk Pelan`) and supporting correspondence:

- **Inconsistent Formatting:** Minor mistakes in commas, `DI NO.` vs `NO. LOT`, storey phrasing, or state spelling (`SELANGOR DARUL EHSAN`) cause repeated technical comments and resubmission delays.
- **Cross-Council Confusion:** Consultants handling projects across multiple Selangor PBTs (e.g., MBSA, MBPJ, MBSJ, MPKj) must constantly switch between differing title structures and council addresses.
- **Repetitive Admin Work:** Cover letters, representative authorization letters (`Surat Wakil`), and owner consent letters (`Surat Kebenaran Pemilik`) are repeatedly retyped for every submission stage.

**TITTLE** solves this in one focused, browser-based workspace with zero backend lock-in—all drafts, saved letter profiles, and generated title history are stored locally in the browser (`localStorage`).

---

## Key Features

### 1. PBT Plan Title Generator (`Pelan Bangunan` — Phase 1: MBSA)
- **Supported Work Types:**
  - `CADANGAN BARU` (New Building Proposal)
  - `TAMBAHAN DAN PINDAAN` (Addition & Alteration — automatically omits Lot No. per MBSA rules)
  - `PINDAAN PELAN LULUS` (Amendment to Approved Plan)
  - `PERMIT SEMENTARA` (Temporary Permit on Existing Building)
  - `BANGUNAN SEMENTARA` (Temporary Building During Construction)
- **CAD-Ready Output:** Generates formal Bahasa Malaysia uppercase titles with AutoCAD/Revit Title Block line-splitting, one-click single-line or MTEXT copy, character/word counts, and smart formatting rule notes.
- **Project History (`Sejarah`):** Saves generated titles locally for quick reload, search, and reuse.

### 2. Official Letter Templates (`TEMPLAT SURAT`)
A curated library of **9 formal Malaysian PBT/AEC `Surat Rasmi` templates** (`SR-01` to `SR-09`) ready to customize, copy-paste, or export to A4 PDF:
- **SR-01:** Surat Iringan Permohonan Pelan Bangunan
- **SR-02:** Surat Wakil Perunding
- **SR-03:** Surat Permohonan Pindaan Kepada Pelan Lulus
- **SR-04:** Surat Permohonan Lanjutan Tempoh Kelulusan Pelan
- **SR-05:** Surat Permohonan Permit Sementara / Struktur Sementara
- **SR-06:** Surat Makluman & Pengemukaan Borang F / CCC
- **SR-07:** Surat Rayuan Pengurangan Denda / Kompaun PBT
- **SR-08:** Surat Pemakluman Pelantikan / Pertukaran Perunding (PSP)
- **SR-09:** Surat Kebenaran Pemilik

Each template supports:
- **Category & Keyword Filtering** (`Permohonan Pelan`, `Pindaan & Lanjutan`, `Permit & Sementara`, `CCC & Pengesahan`, `Rayuan & Pentadbiran`)
- **Quick-Fill (`Isian Pantas Maklumat Surat`):** Fill PBT recipient, reference number, date, project title, owner, PSP, and firm name once, then click **GENERATE**
- **Live Editing, Copy Text & A4 PDF Export:** Direct inline editing with one-click clipboard copy and clean `@media print` A4 PDF export

### 3. Save Folder (`SAVE FOLDER`)
- Click **SAVE** inside Quick-Fill to store reusable project/firm/owner profiles in `localStorage`.
- Manage saved profiles in the dedicated **SAVE FOLDER** view and load any saved profile back into **TEMPLAT SURAT** with one click.

### 4. Selangor PBT Directory (`Direktori PBT`)
- Reference directory covering all **12 Selangor Local Authorities** (`MBSA`, `MBPJ`, `MBSJ`, `MPKj`, `MBDK`, `MPSepang`, `MPAJ`, and others) with phased rollout status, postcode ranges, and official council addresses.

### 5. Bilingual UI (`BM | EN`) & PWA Support
- Switch the interface between **Bahasa Melayu** and **English** from the footer while keeping generated plan titles and official letters in formal Bahasa Malaysia.
- Installable as a Progressive Web App (`manifest.webmanifest`) with dedicated standard and maskable icons.

---

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4 (Swiss International Typographic grid, sharp `0px` geometry, `Plus Jakarta Sans` & `JetBrains Mono`)
- **Icons & Motion:** `lucide-react`, `motion`
- **Persistence:** Browser `localStorage`

---

## Project Structure

```text
├── public/
│   ├── manifest.webmanifest          # PWA manifest
│   └── *.png / favicon.ico           # App & PWA icons
├── src/
│   ├── components/
│   │   ├── Header.tsx                # Top navigation bar
│   │   ├── HomePbtPage.tsx           # PBT selection landing view
│   │   ├── CategorySelectionPage.tsx # Submission category & work type tree
│   │   ├── TitleForm.tsx             # Structured plan title input form
│   │   ├── TitleOutputPanel.tsx      # CAD-ready title preview & copy tools
│   │   ├── SuratRasmiView.tsx        # Official letter templates, quick-fill & PDF export
│   │   ├── SaveFolderView.tsx        # Saved quick-fill profiles manager
│   │   ├── PbtDirectoryView.tsx      # 12 Selangor PBTs directory & spec reference
│   │   ├── HistoryView.tsx           # Saved plan title history
│   │   └── ...
│   ├── data/
│   │   ├── pbtData.ts                # Selangor PBTs, work types, presets & initial form data
│   │   └── suratTemplates.ts         # SR-01 to SR-09 official letter templates
│   ├── i18n/translations.ts          # Malay (ms) & English (en) UI copy
│   ├── types/tittle.ts               # Core TypeScript interfaces and enums
│   └── utils/
│       ├── titleGenerator.ts         # Official MBSA plan title formatting engine
│       └── storage.ts                # localStorage helpers for drafts, history & Save Folder
├── index.html
├── package.json
└── vite.config.ts
```

---

## Getting Started

### Prerequisites
- Node.js (v18 or newer recommended)

### Install & Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Typecheck
npm run lint

# 4. Build for production
npm run build

# 5. Preview production build
npm run preview
```
