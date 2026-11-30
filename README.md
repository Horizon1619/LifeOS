# LifeOS

An offline-first personal life management Android application built with web technologies, bundled via **Vite**, and wrapped natively using **Capacitor 8** with **SQLite** persistent storage.

LifeOS unifies daily financial tracking and nutrition monitoring into a single fast, zero-backend mobile dashboard that works completely offline.

---

## Modules & Features

### 1. Unified Command Dashboard (`www/index.html`)
- **Live SQLite Status Indicator:** Displays active native database connection status.
- **Today at a Glance:** Real-time summary tiles for today's spending (`₹`), monthly spending, today's calorie intake (`kcal`), and daily protein progress (`g`).
- **7-Day Activity Pulses:** Interactive 7-day bar charts visualizing daily spending trends and daily calorie consistency.
- **Native Back Navigation:** Custom Android `OnBackPressedCallback` handling so hardware/gesture back actions navigate smoothly between workspaces before exiting the app.

### 2. HostelKhata — Student Expense Manager (`www/hostelkhata/index.html`)
- **Daily & Monthly Views:** Switch between day-by-day expense logs and monthly spending analytics (total spend, active-day average, and transaction count).
- **Quick Entry & Undo:** Fast expense logging with session undo support, live item search, and date filtering.
- **CSV Export:** One-tap export of recorded expenses to `.csv`.

### 3. Daily Calorie & Deficit Tracker (`www/calories/index.html`)
- **Dynamic BMR & Macro Calculator:** Mifflin-St Jeor maintenance calorie estimator and protein requirement calculator (`g/kg` multiplier) customizable via body weight, height (ft/in), and age.
- **Quick-Add Indian Foods & Autocomplete:** One-tap presets for everyday Indian staples (Roti, Dal, Rice, Boiled Egg, Paneer, Chai, Chicken Breast, Banana) plus a searchable 52-item Indian & everyday food catalog with unit conversions (`g`, `ml`, `pcs`, `bowl`, `cup`, `plate`, `tbsp`, `tsp`) and optional OpenFoodFacts lookup.
- **Deficit & Fat Loss Analytics:** Tracks daily calorie deficit/surplus against maintenance, meal-wise macro splits (Breakfast, Lunch, Snacks, Dinner), a scrollable 21-day visual bar chart, and estimated fat change (`7,700 kcal = 1 kg`).

---

## Architecture & Persistence

- **Native SQLite Layer (`www/lifeos-db.js`):** Uses `@capacitor-community/sqlite` on Android with normalized tables (`expenses`, `food_logs`, `app_settings`, `app_meta`) and indexed `entry_date` columns.
- **Automatic One-Time Migration:** Safely migrates existing `localStorage` data (`hostel_khata_expenses_v1`, `dcdt_targets_v10`, `dcdt_logs_v9`) into SQLite once (`legacy_migration_v1`) while maintaining compatibility fallbacks for desktop browsers.
- **365-Day Retention Policy:** Automatically prunes expense and food log records older than 365 days to keep local storage lean.
- **Offline Caching (`www/sw.js`):** Service Worker caches UI assets and external libraries so the app loads instantaneously in Airplane Mode.

---

## Tech Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES Modules), Tailwind CSS, Lucide Icons
- **Build Tool:** Vite `8.4.0` (multi-page build configuration)
- **Mobile Runtime:** Capacitor `8.6.3` (Android)
- **Database:** `@capacitor-community/sqlite` `8.1.1`

---

## Project Structure

```text
LifeOS/
├── android/                  # Native Android Studio project (MainActivity.java, Gradle)
├── www/                      # Web application source
│   ├── index.html            # Main LifeOS dashboard
│   ├── lifeos-db.js          # SQLite connection, schema, migration & storage API
│   ├── sw.js                 # Service Worker for offline asset caching
│   ├── hostelkhata/
│   │   └── index.html        # Expense manager module
│   └── calories/
│       └── index.html        # Calorie & macro deficit tracker module
├── capacitor.config.json     # Capacitor configuration (webDir: "dist")
├── vite.config.mjs           # Multi-entry Vite bundler config
└── package.json              # Scripts and dependencies
