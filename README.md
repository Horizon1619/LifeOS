```markdown
<div align="center">

# ⚡ LifeOS

**Offline-First Personal Command Center for Android**  
*Track daily expenses, manage calorie deficits, and monitor weekly habits — 100% locally with native SQLite.*

[![Platform](https://img.shields.io/badge/Platform-Android-3DDC84?style=for-the-badge&logo=android&logoColor=white)](https://github.com/Horizon1619/LifeOS/releases)
[![Capacitor](https://img.shields.io/badge/Capacitor-8.6.3-119EFF?style=for-the-badge&logo=capacitor&logoColor=white)](https://capacitorjs.com/)
[![SQLite](https://img.shields.io/badge/Storage-Native%20SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white)](https://github.com/capacitor-community/sqlite)
[![Vite](https://img.shields.io/badge/Bundler-Vite%208.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Offline](https://img.shields.io/badge/Mode-100%25%20Offline-10B981?style=for-the-badge)](#architecture--persistence)

<br />

<a href="https://github.com/Horizon1619/LifeOS/releases/latest">
  <img src="https://img.shields.io/badge/⬇_Download_Latest_APK-v1.0.0-6366F1?style=for-the-badge" alt="Download Latest APK" />
</a>

</div>

---

## ✨ Overview

**LifeOS** transforms multi-page web utilities into a fast, native Android application with zero cloud dependencies, zero subscriptions, and instant offline startup. Every expense, meal log, and macro target is stored directly on your device inside a structured SQLite database.

| Workspace | Purpose | Key Highlights |
| :--- | :--- | :--- |
| **🏠 Unified Dashboard** | Daily Command Center | Live SQLite connection status, today's spend & intake cards, and animated **7-Day Spend & Calorie Pulse** charts |
| **💳 HostelKhata** | Student Expense Manager | Daily & monthly expense breakdowns, active-day averages, instant search, session undo, and one-tap CSV export |
| **🔥 Calorie Tracker** | Nutrition & Deficit Log | Mifflin-St Jeor BMR calculator, 52+ Indian food catalog, meal-wise macro splits, and 21-day deficit & fat-loss chart |

---

## 🚀 Key Features

### 1. Unified Command Dashboard (`www/index.html`)
- **Real-Time Telemetry:** Automatically syncs with SQLite whenever you return from a workspace to display today's spending (`₹`), monthly totals, calorie intake (`kcal`), and protein progress (`g`).
- **Dual 7-Day Activity Pulses:** Side-by-side animated bar charts highlighting daily spending and calorie consistency over the past 7 days.
- **Native Android Navigation:** Custom `OnBackPressedCallback` implementation in `MainActivity.java` ensures hardware/gesture back actions return smoothly from workspaces to the dashboard before exiting.

### 2. HostelKhata — Expense Manager (`www/hostelkhata/index.html`)
- **Daily & Monthly Analytics:** Toggle seamlessly between day-by-day transaction logs and monthly spending summaries.
- **Fast Data Entry:** Built-in date shifting, live keyword search, session undo stack, and one-click `.csv` export.

### 3. Daily Calorie & Deficit Tracker (`www/calories/index.html`)
- **Smart BMR & Macro Engine:** Calculates daily maintenance calories and protein targets (`g/kg`) from your weight, height (`ft/in`), and age.
- **Indian Food Quick-Add & Autocomplete:** One-tap logging for everyday staples (Roti, Dal, Rice, Boiled Egg, Paneer, Chai, Chicken Breast, Banana) plus unit conversions (`g`, `ml`, `pcs`, `bowl`, `cup`, `plate`, `tbsp`, `tsp`) and optional OpenFoodFacts lookup.
- **Fat Loss Estimation:** Visualizes daily calorie deficits/surpluses across a scrollable 21-day chart (`7,700 kcal deficit = 1 kg`).

---

## 🛠️ Architecture & Persistence

```text
┌─────────────────────────────────────────────────────────────┐
│                    LifeOS Android WebView                   │
│   Dashboard (index.html) │ HostelKhata │ Calorie Tracker    │
└─────────────────────────────┬───────────────────────────────┘
                              │ window.LifeOSDB
┌─────────────────────────────▼───────────────────────────────┐
│                 Persistence & Offline Layer                 │
│  • Native SQLite (expenses, food_logs, app_settings, meta)  │
│  • One-time localStorage migration (legacy_migration_v1)    │
│  • Automatic 365-day rolling data retention                 │
│  • Service Worker (sw.js) for offline UI & icon caching     │
└─────────────────────────────────────────────────────────────┘

```

* **Database Schema (`www/lifeos-db.js`):** Normalized `expenses`, `food_logs`, `app_settings`, and `app_meta` tables with indexed `entry_date` columns for fast range queries.
* **Zero-Loss Migration:** Safely migrates legacy `localStorage` keys (`hostel_khata_expenses_v1`, `dcdt_targets_v10`, `dcdt_logs_v9`) once on first launch while preserving browser compatibility fallbacks.
* **True Airplane-Mode Support (`www/sw.js`):** Caches UI stylesheets, fonts, and icon libraries locally after first load.

---

## 📦 Installation (Android)

1. Go to the **[Releases Page](https://www.google.com/url?sa=E&source=gmail&q=https://github.com/Horizon1619/LifeOS/releases/latest)**.
2. Download the `.apk` file under **Assets**.
3. Open the downloaded file on your Android device and allow **"Install from unknown sources"** if prompted.
4. Launch **LifeOS** — the top-right status pill will turn green (`SQLite Active`).

---

## 💻 Local Development & Building

### Prerequisites

* [Node.js](https://nodejs.org/) (v20+)
* [Android Studio](https://developer.android.com/studio) with Android SDK (API 36)

### Setup & Build Commands

```bash
# 1. Install dependencies
npm install

# 2. Preview in desktop browser
npm run dev

# 3. Bundle with Vite & sync native Android project
npm run android

# 4. Open in Android Studio to run or build APK
npx cap open android

```

---

## 🤖 Acknowledgments & AI Disclosure

AI tools were used during the development of this project to assist with UI/UX design, native SQLite integration, Capacitor Android configuration, debugging, and code optimization.

```

```
