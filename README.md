# BhoomiHarmonizer 🇮🇳
### *Multi-Modal Land Record Harmonization & Conflict Resolution Platform*

[![React](https://img.shields.io/badge/React-18.3-blue.svg?style=flat-square&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue.svg?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF.svg?style=flat-square&logo=vite)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC.svg?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Leaflet](https://img.shields.io/badge/Leaflet-1.9-199900.svg?style=flat-square&logo=leaflet)](https://leafletjs.com/)
[![GIGW Compliant](https://img.shields.io/badge/GIGW-Compliant-orange.svg?style=flat-square)](#)

---

## 📌 Overview

**BhoomiHarmonizer** addresses the challenge of fragmented, overlapping, and conflicting land data across multiple authorities and modalities. By synthesizing and reconciling cadastral maps, revenue records, high-resolution drone/Orthorectified Imagery (ORI), municipal GIS, and GNSS ground surveys, BhoomiHarmonizer generates a single, unified, and explainable **Golden Parcel Record**.

Designed following the **Guidelines for Indian Government Websites (GIGW)** and **WCAG 2.1 AA** accessibility standards, the platform provides transparency for citizens and analytical power for revenue officers and surveyors.

---

## 🌟 Key Architecture & Zones

The application is structured into three dedicated zones with granular role-based access control:

```
                          ┌──────────────────────────┐
                          │   Visitor Opens Portal   │
                          └─────────────┬────────────┘
                                        │
                                        ▼
                      ┌────────────────────────────────────┐
                      │   Public Citizen Portal ("/")      │
                      │  - Search parcels / ULPIN / RoR    │
                      │  - Interactive GIS map view        │
                      │  - Verification status & stats     │
                      └─────────────────┬──────────────────┘
                                        │
                                        │  [Login / Unlock]
                                        ▼
                      ┌────────────────────────────────────┐
                      │    Role-Based Authenticated Gate   │
                      └─────────┬────────────────┬─────────┘
                                │                │
             role = citizen/user│                │ role = admin/officer/surveyor
                                ▼                ▼
┌──────────────────────────────────────┐  ┌──────────────────────────────────────┐
│       Citizen Workspace ("/app")     │  │       Admin Workspace ("/admin")     │
├──────────────────────────────────────┤  ├──────────────────────────────────────┤
│ • My Parcels & Registered Holdings   │  │ • Multi-Source Data Ingestion Engine │
│ • Submit Discrepancy / Survey Request│  │ • Spatial & Attribute Harmonization  │
│ • Real-time Application Tracking     │  │ • Boundary Conflict Resolution Tool  │
│ • Digital RoR & Verification Badges  │  │ • Drone vs Satellite Change Detection│
│ • Notification & Alert Center        │  │ • Full Immutable Audit Trail & Logs  │
└──────────────────────────────────────┘  └──────────────────────────────────────┘
```

---

## 🚀 Core Features

### 1. 🌐 Public Citizen Portal (Zero Login)
- **Universal Parcel Search**: Search by Unique Land Parcel Identification Number (ULPIN), Survey/Khasra Number, Village/Tehsil, or Owner Name.
- **GIS Map Viewer**: Interactive geospatial map with boundary visualization, coordinate projection, and land classification overlays.
- **Public Trust & Statistics**: Live portal metrics, open harmonization reports, and citizen grievance/help guides.

### 2. 👤 Citizen Dashboard (`/app`)
- **My Parcels Portfolio**: Direct access to linked land holdings with verification badges and area calculations.
- **Service Request Wizard**: Multi-step guided wizard for submitting mutation requests, boundary re-surveys, and discrepancy claims with document uploads.
- **Status Tracker**: Track administrative actions, revenue department notices, and field survey updates in real-time.

### 3. 🛠️ Staff & Revenue Officer Console (`/admin`)
- **Multi-Modal Data Ingestion**: Seamless ingestion of Shapefiles, GeoJSON, CSVs, GeoTIFFs, and drone imagery datasets.
- **Harmonization Engine**: Rule-based and spatial intersection algorithms that align multiple layer discrepancies into a reconciled Master Parcel.
- **Conflict Resolution Workspace**: Side-by-side comparative split view showing overlapping geometries with vertex-level adjustment and evidence scoring.
- **Temporal Change Detection**: Automated identification of land-use shifts, unauthorized construction, and encroachment over time.
- **Audit Logging & Governance**: Complete, tamper-evident audit logs of all approvals, boundary modifications, and user actions.

### 4. ♿ GIGW & Accessibility Features
- Dynamic text scaling (`A-`, `A`, `A+`)
- High contrast accessibility mode
- English & Hindi language switcher
- WCAG 2.1 AA compliant color contrast, focus outlines, and screen reader friendly tags

---

## 🛠️ Tech Stack

- **Frontend Framework**: [React 18](https://reactjs.org/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite 6](https://vitejs.dev/)
- **Styling & Design System**: [TailwindCSS 3.4](https://tailwindcss.com/) + Custom GIGW Government Theme Tokens
- **Mapping & GIS**: [Leaflet](https://leafletjs.com/) + [React-Leaflet](https://react-leaflet.js.org/)
- **State & Data Management**: [@tanstack/react-query](https://tanstack.com/query) & Context API
- **Charts & Visualizations**: [Recharts](https://recharts.org/)
- **Icons & UI Extras**: [Lucide React](https://lucide.dev/), Canvas Confetti, clsx, tailwind-merge
- **Internationalization**: [i18next](https://www.i18next.com/) + [react-i18next](https://react.i18next.com/)

---

## 📂 Project Structure

```
bhoomiharmonizer/
├── src/
│   ├── components/
│   │   ├── common/          # Reusable UI primitives (Buttons, Badges, Modals)
│   │   ├── layout/          # Government Header, Nav, Footer, Public/User/Admin Layouts
│   │   └── map/             # Leaflet GIS Map components, Layer toggles, Overlays
│   ├── features/
│   │   ├── admin/           # Admin views (Ingest, Harmonize, Conflicts, Audit, Users)
│   │   ├── auth/            # Role guards, login handler, session manager
│   │   ├── citizen/         # User/Citizen portal views (Parcels, Requests wizard)
│   │   └── public/          # Public-facing views (Home, Search, Map, Stats, Help)
│   ├── lib/                 # Utility functions, GIS math, Mock data, Supabase client
│   ├── styles/              # Global styles, high-contrast mode, and print rules
│   ├── types/               # TypeScript interfaces & domain models
│   ├── App.tsx              # Application Routing & Role Boundaries
│   ├── index.css            # Tailwind directives & GIGW base theme
│   └── main.tsx             # Application bootstrap
├── public/                  # Static assets, emblems, sample GIS files
├── package.json             # Dependencies and build scripts
├── tailwind.config.js       # Custom palette (Saffron, Navy, Ashoka Blue, Olive)
├── tsconfig.json            # Strict TypeScript configuration
└── vite.config.ts           # Vite bundler configuration
```

---

## ⚡ Getting Started

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm** / **yarn** / **pnpm**

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/SINGH0883/BhoomiHarmonizer.git
   cd BhoomiHarmonizer
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Start the Development Server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

5. **Build for Production:**
   ```bash
   npm run build
   ```

---

## 👥 Roles & Demo Credentials

| Role | Synthetic Username | Password | Default Redirect | Scope |
|---|---|---|---|---|
| **Public User** | *No login needed* | - | `/` | Read-only public parcel search & map |
| **Citizen** | `citizen` / `user` | `demo123` | `/app` | Manage owned parcels, file survey requests |
| **Revenue Officer** | `officer` | `demo123` | `/admin` | Review conflicts, approve mutations |
| **Admin** | `admin` | `demo123` | `/admin` | Full system governance, ingestion & audit |

---

## 📜 License

This project is open-sourced under the **MIT License**.

---

### 🇮🇳 Developed for Smart India Hackathon (SIH)
*Empowering citizens and land administration with unified, verifiable, and transparent geospatial records.*
