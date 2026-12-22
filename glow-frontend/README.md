<div align="center">
  <img src="GL%20w.png" alt="GLOW Official Logo" width="180" />

  <h1>GLOW</h1>

  <p><strong>Enterprise Campus Transit &amp; Fleet Management Platform</strong></p>

  <p>
    <img src="https://img.shields.io/badge/React-19-0066FF?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
    <img src="https://img.shields.io/badge/Vite-8-0F172A?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 8" />
    <img src="https://img.shields.io/badge/React_Router-7-0066FF?style=for-the-badge&logo=reactrouter&logoColor=white" alt="React Router 7" />
    <img src="https://img.shields.io/badge/SheetJS-xlsx-0F172A?style=for-the-badge&logo=googlesheets&logoColor=white" alt="SheetJS xlsx" />
  </p>
</div>

---

## System Architecture

GLOW follows a **modular domain-driven frontend architecture** where each user role operates within an isolated module (`layout/` + `views/`) backed by a unified shared infrastructure layer:

```mermaid
flowchart TB
    Entry["App.jsx (Role-Based Router & Splash Orchestration)"]
    Public["Public & Auth Module (/landing, /login)"]

    subgraph Portals["Role-Based Domain Modules"]
        Student["Student Mobility Portal (/student/*)"]
        Driver["Driver Mobile Cockpit (/driver/*)"]
        Admin["Super Admin Command Center (/admin/*)"]
        Finance["Finance & Billing Division (/finance/*)"]
        Transport["Transport Operations Hub (/transport/*)"]
    end

    subgraph Shared["Shared Core Infrastructure (src/shared/)"]
        Context["TransitContext (Global State)"]
        Services["telemetryService (GPS & Alerts)"]
        Components["SplashScreen, ErrorBoundary, RoleSwitcherBar"]
        Utils["excelExport & Data Schemas"]
    end

    Entry --> Public
    Public --> Student
    Public --> Driver
    Public --> Admin
    Public --> Finance
    Public --> Transport

    Student --> Shared
    Driver --> Shared
    Admin --> Shared
    Finance --> Shared
    Transport --> Shared
```

---

## Project Structure

```mermaid
flowchart LR
    Root["GLOW/"] --> Src["src/"]
    Root --> Public["public/"]
    Root --> Pkg["package.json & vite.config.js"]

    Src --> Modules["modules/"]
    Src --> Shared["shared/"]
    Src --> App["App.jsx"]

    Modules --> M1["student/ (layout/ & views/)"]
    Modules --> M2["driver/ (layout/ & views/)"]
    Modules --> M3["admin/ (layout/ & views/)"]
    Modules --> M4["finance/ (layout/ & views/)"]
    Modules --> M5["transport/ (layout/ & views/)"]
    Modules --> M6["public/ (views/)"]

    Shared --> S1["assets/"]
    Shared --> S2["components/"]
    Shared --> S3["context/"]
    Shared --> S4["data/"]
    Shared --> S5["services/"]
    Shared --> S6["utils/"]
```

```text
GLOW/
├── public/                       # Static public assets & icons
├── src/
│   ├── modules/                  # Role-based domain modules
│   │   ├── student/              # Student Mobility Portal
│   │   │   ├── layout/           # StudentLayout, StudentSidebar
│   │   │   └── views/            # Dashboard, LiveTracking, Pass, Fees, Schedule, SOS
│   │   ├── driver/               # Driver Mobile Cockpit
│   │   │   ├── layout/           # DriverLayout
│   │   │   └── views/            # DriverDashboardView (GPS & QR Check-In)
│   │   ├── admin/                # Super Admin Command Center
│   │   │   ├── layout/           # AdminLayout, AdminSidebar
│   │   │   └── views/            # Fleet, Drivers, Routes, Schedules, Maintenance, Reports
│   │   ├── finance/              # Finance & Billing Division
│   │   │   ├── layout/           # FinanceLayout, FinanceSidebar
│   │   │   └── views/            # FeeStructure, Payments, Verification, Refunds, AuditLogs
│   │   ├── transport/            # Transport Operations Hub
│   │   │   ├── layout/           # TransportLayout, TransportSidebar
│   │   │   └── views/            # TransportDashboard, StudentTransport, Reports
│   │   └── public/               # Public & Authentication
│   │       └── views/            # LandingPageView, LoginPageView
│   │
│   ├── shared/                   # Cross-cutting core infrastructure
│   │   ├── assets/               # Brand media & video assets
│   │   ├── components/           # SplashScreen, ErrorBoundary, RoleSwitcherBar
│   │   ├── context/              # TransitContext
│   │   ├── data/                 # Domain schemas & datasets
│   │   ├── services/             # Telemetry & API service layers
│   │   └── utils/                # Excel export & formatting utilities
│   │
│   ├── App.jsx                   # Application router & portal orchestration
│   ├── main.jsx                  # React entry point
│   └── index.css                 # Global design tokens & styles
│
├── index.html                    # HTML entry template
├── package.json                  # Dependencies & scripts
└── vite.config.js                # Vite bundler configuration
```

---

## Core System Portals

| Portal | Route Prefix | Key Capabilities |
|---|---|---|
| **Student Mobility Portal** | `/student/*` | 3-second live GPS telemetry, encrypted QR pass, online fee receipts, 24/7 SOS dispatch |
| **Driver Mobile Cockpit** | `/driver/*` | Trip telemetry control, sub-2-second QR boarding scanner, route sequencer & delay alerts |
| **Super Admin Command Center** | `/admin/*` | Fleet governance, RBAC user management, route/driver assignments, maintenance & SOS logs |
| **Finance & Billing Division** | `/finance/*` | Revenue reconciliation, offline challan verification, tax receipts, `.xlsx` ledger exports |
| **Transport Operations Hub** | `/transport/*` | Route capacity balancing, semester & exam staggered schedules, student transport transfers |

---

## Tech Stack

- **Frontend**: React 19, React Router v7, Vite 8
- **Data & Export**: SheetJS (`xlsx`) for certified financial/operational exports
- **Styling**: Modular CSS with a high-contrast white, electric-blue (`#0066ff`), and slate design system

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

> **Security Note**: Authentication credentials, API keys, and environment-specific secrets are managed externally via environment variables (`.env`) and are excluded from version control.

---
© 2026 GLOW Campus Transit & Fleet Management System. All rights reserved.
