# BhoomiHarmonizer: Antigravity Build Spec (v3)

> Drop this file in your project root (or in `.agent/rules/`) and tell the Antigravity agent:
> **"Read BhoomiHarmonizer_Antigravity_Spec.md and build the app phase by phase. Show a plan and artifacts before writing code."**

**What changed in v3**
- The whole UI now follows an **Indian Government website look** (GIGW-style): utility bar, emblem header, tricolour rule, navy menu bar, news ticker, breadcrumbs, and a full policy footer.
- Added **accessibility controls** (text size A- A A+, high-contrast mode, skip link, Hindi/English) and a WCAG 2.1 AA checklist.
- Restyled the Public Portal, Login, User tab and Admin page to match.

**What changed in v2**
- The **Citizen Portal is now public**: open to everyone, no login, not tied to any username or user ID.
- Added a **Login page (username + password, "Unlock")**.
- Added **role-based redirect**: after login the system checks the role. `user` goes to the **User tab** (`/app`). `admin` goes to the **Admin page** (`/admin`).

---

## 1. Product Summary

**BhoomiHarmonizer** turns fragmented land data (cadastral, revenue, drone/ORI, municipal, GNSS) into one validated, explainable land record.

Three zones, one codebase:

| Zone | Route | Who | Login? | Purpose |
|---|---|---|---|---|
| **Public Citizen Portal** | `/` | Everyone | No | Search any parcel, view public map and verification status |
| **User Tab** | `/app` | Registered users (`role = user`) | Yes | Personal dashboard: my parcels, requests, notifications |
| **Admin Page** | `/admin` | Staff (`role = admin` and staff roles) | Yes | Ingest, harmonize, resolve conflicts, manage users, audit |

**Design principle:** official, calm, map-first, evidence-first. Looks like a trusted Indian Government portal. Nothing decorative. Every screen answers one question.

---

## 2. Access Flow (the most important logic)

```
Visitor opens site
      │
      ▼
 "/"  Public Citizen Portal  (no login, no user id, same for everyone)
      │
      │  click [Login]
      ▼
 "/login"  Username + Password  →  [Unlock]
      │
      ▼
 Supabase Auth verifies credentials
      │
      ▼
 Read role from  profiles.role  (server-side, never from the client)
      │
      ├── role = user ────────────► "/app"    (User tab)
      │
      └── role = admin / officer /
          field_surveyor / auditor ─► "/admin"  (Admin page)
```

### 2.1 Redirect logic

```ts
// src/features/auth/login.ts
const STAFF_ROLES = ['admin', 'officer', 'field_surveyor', 'auditor'] as const;

export async function loginAndRoute(username: string, password: string, navigate: NavigateFn) {
  // Supabase needs an email, so usernames map to a synthetic email.
  const email = `${username.trim().toLowerCase()}@bhoomi.local`;

  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw new Error('Invalid username or password'); // generic on purpose

  const { data: profile } = await supabase
    .from('profiles')
    .select('role, is_active')
    .eq('id', data.user.id)
    .single();

  if (!profile?.is_active) { await supabase.auth.signOut(); throw new Error('Account disabled'); }

  navigate(STAFF_ROLES.includes(profile.role) ? '/admin' : '/app', { replace: true });
}
```

### 2.2 Route guards

```tsx
<Route path="/" element={<PublicLayout/>}>...public routes...</Route>
<Route path="/login" element={<LoginPage/>} />

<Route element={<RequireRole allow={['user']} />}>
  <Route path="/app/*" element={<UserLayout/>} />
</Route>

<Route element={<RequireRole allow={['admin','officer','field_surveyor','auditor']} />}>
  <Route path="/admin/*" element={<AdminLayout/>} />
</Route>
```

Guard rules:
- Not logged in and opens `/app` or `/admin`: redirect to `/login?next=...`.
- Logged in as `user` and opens `/admin`: redirect to `/app`.
- Logged in as staff and opens `/app`: redirect to `/admin`.
- Logged in and opens `/login`: redirect by role.
- The guard is only UX. **Real security is enforced by Supabase RLS** (section 8).

---

## 3. Tech Stack (from the SIH deck)

- **Frontend:** React 18, Vite, TypeScript, Tailwind CSS, React-Leaflet, React Router
- **UI primitives:** shadcn/ui (Radix), lucide-react, Recharts, TanStack Table, TanStack Query
- **Backend/DB:** Supabase (PostgreSQL + PostGIS, Auth, Storage, RLS, Realtime)
- **Processing API:** FastAPI (Python): GeoPandas, Shapely, Rasterio, GDAL, PyTorch, YOLOv8
- **Hosting:** Vercel (frontend), any container host for FastAPI
- **i18n:** `react-i18next`, English + Hindi from day one

---

## 4. Government Theme (GIGW-style, still minimal)

The look follows the **Guidelines for Indian Government Websites and Apps (GIGW 3.0)** and common NIC/Digital India patterns: navy blue as the main color, the tricolour used only as a thin accent, high readability, bilingual, and accessible.

### 4.1 Principles
1. **Govt blue is the primary color.** Saffron and green appear only in the tricolour rule, section underlines and small highlights. Never use saffron or green as text on white (fails contrast).
2. Flat and bordered. No gradients, no heavy shadows, small corner radius (4px).
3. Information first: clear headings, breadcrumbs, tables, numbered steps, visible dates ("Last updated").
4. Bilingual by default (English + Hindi), 16px base text, underlined links.
5. WCAG 2.1 AA everywhere. Status color is always paired with an icon and label.
6. A **prototype disclaimer** is always visible (see 4.8).

### 4.2 `src/styles/tokens.css`

```css
:root {
  /* Brand */
  --primary:#14367A;  --primary-hover:#0E2A60;  --primary-soft:#E8EEF8;  --primary-fg:#FFFFFF;
  --accent: var(--primary);             /* alias used by components */
  --navy-deep:#0A2247;                  /* utility bar, footer, admin sidebar */
  --saffron:#FF9933;  --green:#138808;  --chakra:#000080;   /* chrome accents only */

  /* Surfaces */
  --bg:#F4F6FA;  --surface:#FFFFFF;  --surface-2:#EDF1F7;  --border:#CBD5E1;

  /* Text */
  --text:#1A1A1A;  --text-muted:#475569;
  --link:#0B4FA8;  --link-visited:#5B2C83;

  /* Focus */
  --focus:#F59E0B;
  --ring:0 0 0 3px var(--focus);

  /* Status */
  --ok:#166534;     --ok-soft:#DCFCE7;
  --warn:#92400E;   --warn-soft:#FEF3C7;
  --danger:#B91C1C; --danger-soft:#FEE2E2;
  --info:#1D4ED8;   --info-soft:#DBEAFE;

  /* Shape and motion */
  --radius-sm:2px; --radius:4px; --radius-lg:8px;
  --ease:cubic-bezier(.2,.8,.2,1); --dur:150ms;
  --fs:16px;                             /* changed by A- / A / A+ */
}
html { font-size: var(--fs); }
html[data-fs="sm"] { --fs:14px; }
html[data-fs="lg"] { --fs:18px; }

/* GIGW high-contrast mode (replaces dark mode) */
:root[data-theme="contrast"] {
  --bg:#000; --surface:#000; --surface-2:#111; --border:#FFFFFF;
  --text:#FFFFFF; --text-muted:#E5E5E5;
  --primary:#FFFF00; --primary-hover:#FFE600; --primary-soft:#1A1A00; --primary-fg:#000;
  --navy-deep:#000; --link:#7DF9FF; --link-visited:#FFB3FF; --focus:#FFFFFF;
}
:focus-visible { outline: 3px solid var(--focus); outline-offset: 2px; }
a { color: var(--link); text-decoration: underline; }
a:visited { color: var(--link-visited); }
```

### 4.3 Typography

| Use | Font | Size / Weight |
|---|---|---|
| Body (English + Hindi) | **Noto Sans** + **Noto Sans Devanagari** (self-hosted) | 16px / 400 |
| Headings | Noto Sans | 22 / 28 / 36px, 700, navy `--primary` |
| IDs, ULPIN, coordinates, areas | **JetBrains Mono** | 14px / 400 |

Section titles use bold navy text with a 48px by 3px **saffron underline** below.

### 4.4 Global Government Chrome (every page, all zones)

Build these as shared components in `components/gov/`.

```
┌ Prototype strip (thin, light saffron): "SIH 2026 prototype, not an official Government of India website" ┐
├ Utility bar (--navy-deep, white text, 36px) ───────────────────────────────────────────────┤
│ Skip to main content | Screen Reader Access      A-  A  A+   ◐ High contrast   English | हिन्दी │
├ Header (white) ────────────────────────────────────────────────────────────────────────────┤
│ [Emblem]  भूमि हार्मोनाइज़र  /  BhoomiHarmonizer                       [ Search…  🔍 ]  [Login] │
│           एकीकृत भूमि अभिलेख पोर्टल  /  Integrated Land Record Harmonization Portal          │
│           (Department name, placeholder)                                                    │
├ Tricolour rule: 4px  saffron | white | green ──────────────────────────────────────────────┤
├ Menu bar (--primary, white text, 44px) ────────────────────────────────────────────────────┤
│ Home | Search Parcel | Public Map | Statistics | Help | Contact Us                          │
├ News ticker (surface-2): "Latest Updates ▸ …scrolling text…  [⏸ Pause]" ───────────────────┤
├ Breadcrumb: Home › Search Parcel › UP-AGR-10234 ───────────────────────────────────────────┤
│ <main id="main-content"> …page… </main>                                                     │
├ Footer ────────────────────────────────────────────────────────────────────────────────────┤
```

**Footer (`--navy-deep`, white text):**
- 4 columns: **About** · **Quick Links** · **Policies** · **Contact / Helpdesk**
- Policy row (GIGW): Terms and Conditions · Privacy Policy · Copyright Policy · Hyperlinking Policy · Accessibility Statement · Screen Reader Access · Disclaimer · Sitemap · Feedback · Help
- Bottom bar: "Content owned by: *Department name (placeholder)*" · "Designed and developed by Team ChinhYantra, SIH 2026" · "**Last updated:** 29 Sep 2026" · "Visitors: 000000"

**Behavior:**
- **Skip to main content** is the first focusable element.
- **A- / A / A+** sets `data-fs` (`sm` 14px, default 16px, `lg` 18px) and persists it.
- **High contrast** toggles `data-theme="contrast"` and persists it.
- **Ticker** auto-scrolls, pauses on hover/focus, and has a visible Pause/Play button. Respect `prefers-reduced-motion` (no scrolling, show as static list).
- **Logged-in pages** (User tab, Admin page) keep the same utility bar and header. The header right side shows `Welcome, <username> (<Role>)` and **Sign out** instead of Login. The menu bar is replaced by the sidebar (see 7 and 8).
- **External links** show an icon and hidden text "opens in new tab".
- Every page has a unique `<title>`, one `<h1>`, landmarks (`header`, `nav`, `main`, `footer`), and a breadcrumb.

### 4.5 Component Rules

- **Button:** 40px height, radius 4px. `primary` (navy fill), `secondary` (white, navy border), `ghost`, `danger` (red).
- **Card / service tile:** white, 1px border, **3px navy top border**, no shadow, 20px padding.
- **Stat card:** big navy number, muted label, same top border.
- **Table:** all cell borders 1px, header row `--primary-soft` with bold navy text, zebra rows (`--surface-2`), 44px rows, mono for ID columns, numbered pagination, "Showing 1 to 10 of 240".
- **Form fields:** label above, required marked with `*` and the word "(required)", helper text below, 40px height, 1px border `#64748B`, inline error with icon.
- **Alert / notice:** 4px left border + icon + text (info, success, warning, error).
- **Badge:** soft background + strong text + leading icon.
- **Map:** full-bleed in its panel with a 1px border; controls are small bordered white cards.
- **Empty states:** one line + one action. No illustrations.
- **Motion:** 150ms only, nothing autoplaying except the ticker (with pause).

### 4.6 Accessibility Checklist (GIGW 3.0 / WCAG 2.1 AA)
- Contrast at least 4.5:1 for text, 3:1 for UI components and focus rings.
- Full keyboard navigation, visible focus, logical tab order, no keyboard traps.
- `alt` text on all images, `aria-label` on icon buttons, map has a text alternative (parcel list/table).
- Forms: programmatic labels, error summary at the top with links to fields.
- Content readable at 200% zoom without horizontal scroll (except map and wide tables).
- `lang="en"` / `lang="hi"` set per content block when language switches.
- Test with NVDA or a screen reader and with keyboard only.

### 4.7 Status Vocabulary

| Status | Color | Icon | Meaning |
|---|---|---|---|
| Verified | ok | `BadgeCheck` | Harmonized, confidence at or above threshold, human-approved |
| Auto-matched | info | `Sparkles` | AI matched with high confidence, not yet human-reviewed |
| Needs review | warn | `AlertTriangle` | Confidence below threshold |
| Conflict | danger | `ShieldAlert` | Overlap, gap, or attribute mismatch |
| Pending | neutral | `Clock` | Awaiting processing or officer action |

### 4.8 Emblem and Compliance Note
- Use `/assets/emblem-placeholder.svg` for the demo. The **State Emblem of India** is protected by law (State Emblem of India (Prohibition of Improper Use) Act, 2005), so use the official emblem only when authorised by the owning department.
- Keep the **prototype disclaimer strip** visible until the portal is officially adopted.
- A real deployment would move to a `gov.in` / `nic.in` domain, add the department's official name, and complete a GIGW audit.

---

## 5. Public Citizen Portal (no login, for all visitors)

**Goal:** anyone can check land verification status in seconds. The page is identical for every visitor. There is no username, user ID, or personalization here.

### 5.1 Routes (all public)

| Route | Screen |
|---|---|
| `/` | Portal Home |
| `/search` | Parcel Search results |
| `/parcel/:ulpin` | Public Parcel View (limited fields) |
| `/map` | Public Map |
| `/stats` | Progress Dashboard |
| `/help` | How it works + FAQ |

### 5.2 Header and Menu
Uses the shared chrome from 4.4. Menu bar: `Home` · `Search Parcel` · `Public Map` · `Statistics` · `Help` · `Contact Us`. The **Login** button sits in the header (right side) and is visible on every public page.

### 5.3 Portal Home
```
[Prototype strip] [Utility bar] [Header] [Tricolour rule] [Menu bar] [Ticker]

┌ Hero (primary-soft panel) ────────────────────────────────────┐
│  Search Your Land Record                                      │
│  Tabs: [ ULPIN ] [ Survey No. ] [ Village / Ward ]            │
│  [ Enter ULPIN (14 digits) ....................... ] [Search] │
│  ⓘ Public search shows limited, non-personal information.     │
└───────────────────────────────────────────────────────────────┘

Statistics (4 stat cards)
 [ Parcels Verified ] [ Villages Covered ] [ Conflicts Resolved ] [ Updated Today ]

Citizen Services (6 tiles, 3 x 2 grid)
 [Search Parcel] [View Public Map] [Verification Status]
 [Raise Correction 🔒 Login required] [Track Request 🔒 Login required] [Help and FAQ]

┌ Public map preview (60%) ─────────┐ ┌ Latest Updates (40%) ───────┐
│ Verified parcels layer            │ │ 29 Sep 2026  Ward 12 ...    │
│ [Open full map →]                 │ │ 25 Sep 2026  New drone ...  │
└───────────────────────────────────┘ │ [View all]                   │
                                      └─────────────────────────────┘

How it works:  ① Collect data  →  ② AI matching  →  ③ Officer verification

About the Portal (short paragraph + "Read more")
Card: "Own land here? Login to view your parcels and raise a correction request. [Login]"

[Footer]
```

### 5.4 Public Parcel View
Reads from the `public_parcels` view only (section 8). Shows:
- Map with boundary, Satellite/Street toggle.
- ULPIN (mono), village, ward, land use, recorded area, last updated.
- **Verification badge** and a plain-language line: "Verified against drone imagery on 12 Mar 2026."
- **Hidden from public:** owner name, Aadhaar, documents, evidence details, history.
- Footer CTA: "Own this parcel? **Login** to view full details or raise a correction request."

### 5.5 Public UX Requirements
- No cookies or tracking required to browse.
- Mobile-first, works on slow networks (skeleton loaders, lazy-loaded map tiles).
- Rate-limit public search (for example 30 requests/min per IP) to prevent bulk scraping.
- Hindi/English complete. WCAG AA. Touch targets at least 44px.

---

## 6. Login Page ("Unlock")

**Route:** `/login`. Uses the same government chrome (prototype strip, utility bar, header, tricolour rule) with a **centered card, max width 420px** on `--bg`. The card has a 3px navy top border.

```
┌──────────────────────────────────┐
│  Sign in                         │
│  Authorised users only           │
│                                  │
│  Username *  (required)          │
│  [______________________]        │
│  Password *  (required)          │
│  [______________________] 👁      │
│                                  │
│  Captcha (after 3 failed tries)  │
│  [ image ] [____] ↻ 🔊            │
│                                  │
│  [        🔓  Unlock        ]     │  ← primary button
│                                  │
│  Forgot password?                │
│  New user? Create account        │
│  ← Back to public portal         │
└──────────────────────────────────┘
ⓘ Notice: Unauthorised access is prohibited. Activity is logged.
```

### 6.1 Behavior
- Fields: **username** and **password** (show/hide toggle). No role picker; the role is never chosen by the user.
- Button label **Unlock**. On submit the lock icon swaps to an open lock (150ms), then redirects by role (section 2).
- Errors are generic: "Invalid username or password." Never reveal which one was wrong.
- **CAPTCHA:** shown after 3 failed attempts, with an audio option and refresh (use an accessible provider such as hCaptcha or Turnstile).
- **Lockout:** 5 failed attempts locks the account for 15 minutes (`failed_attempts`, `locked_until` in `profiles`, updated by a Postgres function or Edge Function).
- **Session:** Supabase session with auto-refresh; "Sign out" in the header clears it. Idle timeout for admin: 30 minutes.
- **Create account** creates `role = user` only. Admin accounts are created **only** by an existing admin (Users tab) or by seed script. The signup form has no role field, and a database trigger forces `role = 'user'` on self-signup.
- **Forgot password:** users get a reset link/OTP; staff reset goes through an admin.
- Username rules: 4 to 20 chars, `a-z 0-9 _ .`. Password: minimum 8 chars, checked against common-password list.

---

## 7. User Tab (`/app`, role = user)

**Goal:** a registered user sees their own land status in under 10 seconds.

### 7.1 Layout
Government chrome from 4.4 on top (header shows `Welcome, <username> (User)` and **Sign out**). Below it, a **left sidebar** on desktop (white, 1px border, active item has a navy left bar) and a bottom tab bar on mobile: `Home` · `My Parcels` · `Requests` · `Alerts` · `Profile`. A breadcrumb sits above the page title.

### 7.2 Routes

| Route | Screen |
|---|---|
| `/app` | Home |
| `/app/parcels` | My Parcels |
| `/app/parcels/:ulpin` | Parcel Detail (full) |
| `/app/requests` | My Requests |
| `/app/requests/new` | Raise Correction Request |
| `/app/notifications` | Alerts |
| `/app/profile` | Profile and password change |

### 7.3 Home
1. Greeting + 3 stat cards: Total parcels · Verified · Need attention.
2. **My parcels** card grid: mini-map, ULPIN, village, area, status badge.
3. **Recent activity** timeline (last 5).
4. **Link parcel:** "Add a parcel by ULPIN" (verified via OTP or officer approval).

### 7.4 Parcel Detail (hero screen)
Two columns (stack on mobile).

**Left (60%): Map**
- Satellite/Street toggle, layer chips: `Cadastral` · `Drone/ORI` · `Buildings` · `Neighbours`.
- **Compare slider** between cadastral boundary and drone imagery.

**Right (40%): tabs**
- **Overview:** ULPIN, owner (own name only), survey no., village/ward, land use, recorded vs measured area.
- **Verification:** status badge, confidence ring, and a **"Why this result?"** accordion with evidence (sources matched, area difference, boundary offset in meters).
- **History:** version timeline from `parcel_versions`.
- **Documents:** RoR extract and map PDF.

Discrepancy banner when relevant:
> "Recorded area 0.45 ha differs from measured 0.47 ha. [Raise correction request]"

### 7.5 Correction Request (3 steps)
1. Issue type: Boundary · Area · Owner name · Land use · Other
2. Description + proof upload (photo/PDF, max 10 MB)
3. Review and submit, get a request ID

Tracking: `Submitted → Under review → Field verification → Resolved / Rejected`.

---

## 8. Admin Page (`/admin`, role = admin and staff roles)

**Goal:** an officer clears the conflict queue quickly, with evidence, and every action is auditable.

**Layout:** government chrome from 4.4 on top (header shows `Welcome, <username> (Admin)` and **Sign out**), then a **dark navy sidebar** (`--navy-deep`, 240px, white text, active item highlighted with a saffron left bar), a breadcrumb, a page title bar with actions on the right, and dense bordered tables on `--bg`. Session timer is shown in the header.

### 8.1 Routes

| Route | Screen | Roles |
|---|---|---|
| `/admin` | Overview | all staff |
| `/admin/map` | Map Workspace | all staff |
| `/admin/ingest` | Data Ingestion | admin |
| `/admin/harmonize` | Harmonization Jobs | admin, officer |
| `/admin/conflicts` | Conflict Queue | admin, officer, surveyor |
| `/admin/conflicts/:id` | Conflict Review | admin, officer |
| `/admin/changes` | Change Detection | admin, officer |
| `/admin/requests` | User Requests | admin, officer |
| `/admin/parcels` | Parcel Registry | all staff |
| `/admin/reports` | Reports and Export | admin, officer, auditor |
| `/admin/users` | Users and Roles | **admin only** |
| `/admin/settings` | Thresholds and Config | **admin only** |
| `/admin/audit` | Audit Log | admin, auditor |

The sidebar shows only the items allowed for the logged-in role.

### 8.2 Overview
- **KPIs:** Parcels harmonized % · Open conflicts · Avg confidence · Pending requests · Jobs running.
- **Charts (single accent color):** conflicts by type (bar), progress over time (line), confidence distribution (histogram).
- **Needs attention:** oldest 5 conflicts and requests.

### 8.3 Data Ingestion
- Drag-and-drop: `SHP, GeoJSON, GeoTIFF, CSV, KML`.
- Per-file card: detected format, CRS, feature count, mini-map preview, attribute mapping table.
- Stepper: `Uploaded → Cleaned → CRS standardized → Mapped → Loaded`.
- Errors inline with row numbers, plus downloadable error report.

### 8.4 Harmonization Jobs
- Table: job ID, area, sources, started, duration, status, processed, conflicts found.
- **Run job** dialog: pick area (draw or ward/village), sources, confidence threshold.
- Live progress via Supabase Realtime.

### 8.5 Conflict Queue
- Filters: type, confidence band, ward, age, assignee.
- Bulk actions: assign, auto-resolve high-confidence, export.
- Shortcuts: `J/K` next/prev, `A` approve, `R` reject, `E` escalate.

### 8.6 Conflict Review (split view)
```
┌───────────────────────┬─────────────────────┐
│ Map (swipe compare)   │ Evidence panel       │
│ Cadastral vs ORI      │ · Confidence: 0.82   │
│ overlay + diff area   │ · Sources agreeing   │
│                       │ · Area delta         │
│                       │ · Boundary offset    │
│                       │ · Model version      │
├───────────────────────┴─────────────────────┤
│ [Approve] [Edit] [Reject] [Escalate]  + comment (required on reject/edit) │
└─────────────────────────────────────────────┘
```
Every decision writes to `audit_log` and creates a `parcel_versions` row.

### 8.7 Map Workspace
- Layers: Satellite, Cadastral, Revenue, Municipal, Buildings, Roads/Utilities, DSM/DTM, GNSS.
- Opacity per layer, color-by (status / confidence / land use).
- Tools: measure, draw AOI, select parcel, snap to GNSS.

### 8.8 Users and Roles (admin only)
- Table of accounts: username, name, role, status, last login.
- Actions: create user, set role, disable/enable, reset password, unlock a locked account.
- Role changes are written to `audit_log`.

| Role | Lands on | Permissions |
|---|---|---|
| `user` | `/app` | Read own parcels, create requests |
| `field_surveyor` | `/admin` | Read assigned parcels, submit field verification |
| `officer` | `/admin` | Review conflicts, approve/reject, handle requests |
| `admin` | `/admin` | Everything, including users, thresholds, ingestion |
| `auditor` | `/admin` | Read-only everything + audit log |

### 8.9 Settings (admin only)
Auto-resolve confidence threshold (default 0.90), snap tolerance, overlap tolerance, minimum parcel area, model version, notification templates, session timeout.

---

## 9. Data Model (Supabase / PostGIS)

```sql
create extension if not exists postgis;

create type parcel_status as enum ('pending','auto_matched','needs_review','conflict','verified');
create type conflict_type as enum ('boundary_mismatch','attribute_discrepancy','overlap','gap','unregistered_structure');
create type app_role as enum ('user','field_surveyor','officer','admin','auditor');

create table profiles (
  id uuid primary key references auth.users on delete cascade,
  username text unique not null check (username ~ '^[a-z0-9_.]{4,20}$'),
  full_name text, phone text,
  role app_role not null default 'user',
  ward_scope text[], lang text default 'en',
  is_active boolean default true,
  failed_attempts int default 0, locked_until timestamptz,
  last_login timestamptz, created_at timestamptz default now()
);

-- Force role = 'user' on self-signup; only admins may change roles later.
create function enforce_default_role() returns trigger as $$
begin
  if auth.role() <> 'service_role' then new.role := 'user'; end if;
  return new;
end $$ language plpgsql security definer;
create trigger profiles_default_role before insert on profiles
  for each row execute function enforce_default_role();

create table parcels (
  ulpin char(14) primary key,
  survey_no text, village text, ward text, land_use text,
  recorded_area_ha numeric, measured_area_ha numeric,
  geom geometry(MultiPolygon, 4326) not null,
  status parcel_status default 'pending',
  confidence numeric check (confidence between 0 and 1),
  updated_at timestamptz default now()
);
create index parcels_geom_gix on parcels using gist (geom);

create table parcel_owners (
  parcel_ulpin char(14) references parcels,
  owner_id uuid references profiles,
  owner_name text, share numeric,
  primary key (parcel_ulpin, owner_id)
);

create table parcel_versions (
  id bigserial primary key, parcel_ulpin char(14) references parcels,
  geom geometry(MultiPolygon, 4326), attributes jsonb,
  changed_by uuid, reason text, created_at timestamptz default now()
);

create table source_layers (
  id uuid primary key default gen_random_uuid(),
  kind text, name text, crs text, feature_count int,
  storage_path text, uploaded_by uuid, created_at timestamptz default now()
);

create table harmonization_jobs (
  id uuid primary key default gen_random_uuid(),
  aoi geometry(Polygon, 4326), source_ids uuid[], threshold numeric,
  status text, processed int default 0, conflicts_found int default 0,
  started_at timestamptz, finished_at timestamptz
);

create table conflicts (
  id uuid primary key default gen_random_uuid(),
  parcel_ulpin char(14) references parcels, job_id uuid references harmonization_jobs,
  type conflict_type, confidence numeric, evidence jsonb,
  proposed_geom geometry(MultiPolygon, 4326), status text default 'open',
  assignee uuid, resolved_by uuid, resolved_at timestamptz
);

create table citizen_requests (
  id uuid primary key default gen_random_uuid(),
  parcel_ulpin char(14) references parcels, user_id uuid references profiles,
  issue text, description text, attachments text[],
  status text default 'submitted', created_at timestamptz default now()
);

create table audit_log (
  id bigserial primary key, actor uuid, action text,
  entity text, entity_id text, diff jsonb, created_at timestamptz default now()
);

-- PUBLIC portal reads ONLY this view (no owner data).
create view public_parcels as
  select ulpin, village, ward, land_use, recorded_area_ha, status, updated_at, geom
  from parcels;
grant select on public_parcels to anon, authenticated;
```

### 9.1 RLS rules (real security lives here)
- `anon` (not logged in): `select` on `public_parcels` only. No access to any other table.
- `user`: `select` on `parcels` only where a row exists in `parcel_owners` for `auth.uid()`; insert/select own `citizen_requests`.
- `officer` / `field_surveyor`: select/update within their `ward_scope`.
- `admin`: full access. `auditor`: read-only on everything.
- `profiles`: users can read/update only their own row, and **cannot change** `role`, `is_active`, `locked_until`. Only `admin` can.
- `audit_log`: insert by trigger/service only. Select for `admin` and `auditor`.
- Owner PII exposed only through owner-scoped queries or a masked view.

---

## 10. FastAPI Processing Endpoints (staff only, JWT + role check)

| Method | Path | Description |
|---|---|---|
| POST | `/ingest` | Validate + convert file, return detected CRS/schema |
| POST | `/harmonize` | Start job (CRS transform, topology fix, matching) |
| GET | `/jobs/{id}` | Progress + summary |
| POST | `/match` | Parcel/feature matching with score |
| POST | `/detect-changes` | Compare ORI vs cadastral, return new/changed features |
| POST | `/resolve/{conflict_id}` | Apply approved resolution, write version |

Verify the Supabase JWT on every request and check the role from `profiles`. Return an `evidence` JSON for every match: `{sources, iou, area_delta_m2, offset_m, model_version, features_used}`. It powers "Why this result?".

---

## 11. Folder Structure

```
/apps
  /web
    /src
      /components/ui        # shadcn primitives (restyled to the government tokens)
      /components/gov       # UtilityBar, GovHeader, TricolourRule, MenuBar, NewsTicker,
                            # Breadcrumb, GovFooter, TextSizeControl, ContrastToggle, ProtoStrip
      /features
        /public             # portal home, search, public parcel, map, stats
        /auth               # login page, guards, loginAndRoute
        /user               # /app screens
        /admin              # /admin screens
      /lib                  # supabase client, api client, i18n
      /styles               # tokens.css
      /assets               # emblem-placeholder.svg, fonts (Noto Sans, Noto Sans Devanagari)
  /api                      # FastAPI service
/supabase
  /migrations               # SQL from section 9
  /seed                     # demo parcels + demo accounts (see 11.1)
```

### 11.1 Demo accounts (seed, for testing only, change before deploying)

| Username | Password | Role | Expected landing |
|---|---|---|---|
| `demo_user` | set in `.env.local` | `user` | `/app` |
| `demo_admin` | set in `.env.local` | `admin` | `/admin` |

Never commit real passwords. Read them from environment variables.

---

## 12. Build Phases for the Antigravity Agent

Run each as a separate task. Ask for an **Implementation Plan artifact** first, review it, then approve.

1. **Foundation + Government chrome:** Vite + TS + Tailwind, `tokens.css` (section 4.2), shadcn, i18n, and all `components/gov` pieces (prototype strip, utility bar with A-/A/A+ and high-contrast, header, tricolour rule, menu bar, ticker, breadcrumb, footer). Then the public/user/admin layout shells.
2. **Database + Auth:** migrations, RLS, `public_parcels` view, seed 50 demo parcels and the two demo accounts.
3. **Public Citizen Portal:** home, search, public parcel view, public map, stats, help.
4. **Login + role routing:** login page ("Unlock"), `loginAndRoute`, `RequireRole` guards, lockout, sign-out, signup (role forced to `user`).
5. **User tab:** home, my parcels, parcel detail with compare slider, correction request flow, alerts, profile.
6. **Admin core:** overview, conflict queue, conflict review with audit writes, users and roles.
7. **Ingestion + jobs:** upload UI, FastAPI `/ingest` and `/harmonize` (mock AI with IoU matching first).
8. **Map workspace, change detection, reports, settings, audit.**
9. **Polish and compliance:** GIGW/WCAG 2.1 AA checks (keyboard, screen reader, contrast, 200% zoom), empty/error/loading states, responsive QA, and browser-agent tests for both login paths.

---

## 13. Agent Rules (paste into `.agent/rules/`)

```
- Follow the Indian Government (GIGW-style) look: navy primary, tricolour only as a thin accent, flat bordered cards, 4px radius.
- Use only CSS variables from tokens.css. Never hardcode colors. Never use saffron or green as text on white.
- Every page renders the shared chrome: prototype strip, utility bar, header, tricolour rule, footer.
- Every page has a skip link, one h1, landmarks, breadcrumb, unique title, and a visible "Last updated".
- Text-size (A-/A/A+) and high-contrast controls must work on every page and persist.
- Links are underlined. Required fields show * and the word "(required)".
- Status colors always come with icon + text.
- No gradients, no heavy shadows, no decorative illustrations.
- Use the placeholder emblem only; do not embed the official State Emblem.
- The public portal never calls authenticated tables; it uses only the public_parcels view.
- Role is read from profiles.role on the server side; never trust a role sent by the client.
- Signup can only create role = user. No role field in any public form.
- After login: user -> /app, admin/staff -> /admin. Guards redirect wrong-role access.
- Login errors are always generic ("Invalid username or password").
- Every list has loading (skeleton), empty, and error states.
- All user-facing strings go through i18n (en + hi).
- Never expose owner PII outside RLS-protected queries.
- Every admin mutation must write to audit_log.
- Prefer small components (<150 lines). Co-locate feature code.
- TypeScript strict; no `any`.
- After each phase: run build, lint, and a browser smoke test, then summarize.
```

---

## 14. Definition of Done

- A visitor with **no login** can search a parcel and see its public status and map.
- Logging in as `demo_user` lands on `/app`; logging in as `demo_admin` lands on `/admin`.
- A `user` who types `/admin` in the URL is sent back to `/app`; access is also blocked by RLS.
- Five wrong passwords lock the account for 15 minutes; an admin can unlock it from Users.
- An officer can open a conflict, compare sources, approve or reject with a comment, and see it in the audit log.
- The portal looks like an Indian Government site: prototype strip, utility bar, emblem header, tricolour rule, navy menu bar, ticker, breadcrumbs, and full policy footer on every page.
- A-/A/A+ and High contrast work on every page; default and high-contrast themes pass WCAG 2.1 AA; Hindi and English are complete.
- Lighthouse on the public home page: Performance at least 85, Accessibility at least 95.
