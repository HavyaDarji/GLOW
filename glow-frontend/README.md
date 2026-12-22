# GLOW — Campus Transit & Fleet Management System

GLOW is an enterprise-grade university transit and smart fleet mobility platform designed for high-precision real-time bus tracking, encrypted RFID/QR digital passes, automated fee reconciliations, and instant safety command.

![GLOW 3D Enterprise Architecture](public/glow-3d-architecture.jpg)

---

## System Architecture & Modular Structure

GLOW is organized around **role-based domain modules** with persistent role layouts, isolated view components, and a shared core infrastructure layer:

```text
src/
├── modules/
│   ├── student/          # Student Mobility Portal (layout/ & views/)
│   ├── driver/           # Driver Mobile Cockpit (layout/ & views/)
│   ├── admin/            # Super Admin Command Center (layout/ & views/)
│   ├── finance/          # Finance & Billing Division (layout/ & views/)
│   ├── transport/        # Transport Operations Hub (layout/ & views/)
│   └── public/           # Landing & Authentication Views
│
├── shared/
│   ├── assets/           # Brand media, logos & visual assets
│   ├── components/       # SplashScreen, ErrorBoundary, RoleSwitcherBar
│   ├── context/          # Global state & transit telemetry context
│   ├── data/             # Domain schemas & mock datasets
│   ├── services/         # Telemetry & API service layers
│   └── utils/            # Export & formatting utilities
│
└── App.jsx               # Role-based routing & portal orchestration
```

---

## Core System Portals

### 1. Student Mobility Portal (`/student/dashboard`)
- **Live 3-Second GPS Telemetry**: Real-time interactive map with bus location, upcoming stop ETAs, speed indicator, and traffic warnings.
- **Encrypted Digital QR Pass**: Encrypted anti-counterfeit QR pass with student ID, route allocation, and 1-click PDF download.
- **Fees & Payment Receipts**: Online UPI/Card gateway, downloadable tax invoices, and payment history.
- **Emergency & SOS Dispatch**: One-tap emergency broadcast alerting campus security and dispatch with live GPS coordinates.

### 2. Driver Mobile Cockpit (`/driver/dashboard`)
- **Trip Telemetry Control**: Start, pause, and complete trips with automated speed logging and GPS broadcast.
- **Passenger Check-In**: High-speed camera QR scanner for sub-2-second student pass validation.
- **Route Navigator & Delays**: Step-by-step turn sequence and 1-click delay broadcast to students.

### 3. Super Admin Command Center (`/admin/dashboard`)
- **Fleet Governance**: Real-time status across campus shuttles and transit corridors.
- **User & Roster Management**: RBAC roles, driver assignments, and student route transfers.
- **Maintenance & Incidents**: Vehicle fitness certificates, fuel consumption metrics, and SOS logs.

### 4. Finance & Billing Division (`/finance/dashboard`)
- **Revenue Reconciliation**: Track fee realizations, pending dues, and automated payment receipts.
- **Offline Challan Verification**: Verify bank slips with certified audit stamps.
- **Ledger Export**: 1-click Excel (`.xlsx`) and PDF revenue reports.

### 5. Transport Operations Hub (`/transport/dashboard`)
- **Route Optimization**: Real-time capacity balancing to prevent overcrowding.
- **Schedule Management**: Regular semester and exam special staggered shifts.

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
