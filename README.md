```markdown
<div align="center">

<!-- Animated Wave Header Banner -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:090d16,50:4f46e5,100:10b981&height=210&section=header&text=LifeOS&fontSize=72&fontColor=f8fafc&fontAlignY=38&desc=Offline-First%20Personal%20Command%20Center%20for%20Android&descAlignY=62&descSize=18&animation=fadeIn" width="100%" alt="LifeOS Banner" />

<!-- Dynamic Typing Tagline -->
<a href="https://github.com/Horizon1619/LifeOS/releases/latest">
  <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=16&duration=2800&pause=1000&color=818CF8&center=true&vCenter=true&width=580&lines=Zero+Cloud.+Zero+Subscriptions.+100%25+Local+SQLite.;Expense+Tracking+%2B+Calorie+Deficit+Engine+in+One+App.;Built+with+Capacitor+8%2C+Vite%2C+and+Native+Android+Bridge." alt="Typing SVG" />
</a>

<br />

<!-- Glowing Status & Tech Badges -->
<p>
  <a href="https://github.com/Horizon1619/LifeOS/releases/latest">
    <img src="https://img.shields.io/badge/RELEASE-v1.0.0-6366f1?style=for-the-badge&logo=github&logoColor=white" alt="Release v1.0.0" />
  </a>
  <img src="https://img.shields.io/badge/ANDROID-NATIVE_APK-10b981?style=for-the-badge&logo=android&logoColor=white" alt="Android" />
  <img src="https://img.shields.io/badge/DATABASE-SQLITE_3-0f172a?style=for-the-badge&logo=sqlite&logoColor=38bdf8" alt="SQLite" />
  <img src="https://img.shields.io/badge/CAPACITOR-8.6.3-0f172a?style=for-the-badge&logo=capacitor&logoColor=38bdf8" alt="Capacitor" />
  <img src="https://img.shields.io/badge/OFFLINE-AIRPLANE_READY-0f172a?style=for-the-badge&logo=pwa&logoColor=34d399" alt="Offline" />
</p>

<!-- Primary Download CTA -->
<p>
  <a href="https://github.com/Horizon1619/LifeOS/releases/latest">
    <img src="https://img.shields.io/badge/⬇_DOWNLOAD_LIFEOS.APK-INSTALL_ON_ANDROID-4f46e5?style=for-the-badge" alt="Download APK" />
  </a>
</p>

</div>

---

### `// SYSTEM OVERVIEW`

**LifeOS** is a dark-glassmorphic, offline-first Android workspace that unifies daily financial tracking and precision nutrition logging into a single native shell. Designed for instant startup and zero latency, every transaction, meal entry, and macro target lives permanently inside an on-device **SQLite** database—no accounts, no internet required, and zero telemetry.

<table>
  <tr>
    <td width="33%" valign="top">
      <h4 align="center">⚡ Command Hub</h4>
      <p align="center"><code>www/index.html</code></p>
      <ul>
        <li>Live <b>SQLite Active</b> telemetry pill</li>
        <li>Real-time spend &amp; intake counters</li>
        <li>Dual <b>7-Day Spend &amp; Calorie Pulse</b> animated bar graphs</li>
        <li>Native hardware back-button routing</li>
      </ul>
    </td>
    <td width="33%" valign="top">
      <h4 align="center">💳 HostelKhata</h4>
      <p align="center"><code>www/hostelkhata/</code></p>
      <ul>
        <li>Daily &amp; monthly spend analytics</li>
        <li>Active-day average calculator</li>
        <li>Instant search &amp; session <kbd>Undo</kbd></li>
        <li>One-tap <code>.csv</code> ledger export</li>
      </ul>
    </td>
    <td width="33%" valign="top">
      <h4 align="center">🔥 Deficit Tracker</h4>
      <p align="center"><code>www/calories/</code></p>
      <ul>
        <li>Mifflin-St Jeor BMR &amp; protein engine</li>
        <li>52+ Indian foods &amp; unit converter</li>
        <li>Scrollable 21-day deficit &amp; fat-loss chart (<code>7,700 kcal = 1 kg</code>)</li>
        <li>Meal-wise macro split cards</li>
      </ul>
    </td>
  </tr>
</table>

---

### `// ARCHITECTURE & DATA PIPELINE`

```mermaid
flowchart LR
    A[📱 Android WebView<br/>Dashboard • Khata • Calories] -->|window.LifeOSDB| B{Native Bridge<br/>Capacitor 8}
    B -->|Android| C[(🗄️ SQLite DB<br/>expenses • food_logs • settings)]
    B -->|Browser Fallback| D[(🌐 localStorage<br/>Seamless Dev Mode)]
    E[⚙️ Service Worker<br/>sw.js] -.->|Caches UI & Icons| A
    C -->|Rolling Cleanup| F[🧹 365-Day Retention]

    style A fill:#1e293b,stroke:#6366f1,stroke-width:2px,color:#f8fafc
    style B fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#f8fafc
    style C fill:#064e3b,stroke:#10b981,stroke-width:2px,color:#f8fafc
    style D fill:#1e293b,stroke:#94a3b8,stroke-width:1px,color:#cbd5e1
    style E fill:#1e1b4b,stroke:#818cf8,stroke-width:1px,color:#e0e7ff
    style F fill:#0f172a,stroke:#f59e0b,stroke-width:1px,color:#fef3c7

```

---

### `// QUICK INSTALL`

1. Head over to **[Releases → v1.0.0](https://www.google.com/url?sa=E&source=gmail&q=https://github.com/Horizon1619/LifeOS/releases/latest)** and grab `LifeOS.apk`.
2. Open the APK on your Android device and allow **Install from unknown sources** if prompted.
3. Launch **LifeOS** — the top-right status indicator will glow green (`SQLite Active`).

---

#### Prerequisites

* **Node.js** `v20+`
* **Android Studio** with Android SDK (`API 36`)

#### Build Workflow

```bash
# 1. Install dependencies
npm install

# 2. Run local browser preview
npm run dev

# 3. Bundle web assets with Vite & sync native Android project
npm run android

# 4. Launch Android Studio to compile APK or run on device
npx cap open android

```

#### Directory Layout

```text
LifeOS/
├── android/                  # Native Android project (MainActivity.java, Gradle)
├── www/
│   ├── index.html            # Dark-glassmorphic LifeOS command dashboard
│   ├── lifeos-db.js          # SQLite connection manager, schema & migration engine
│   ├── sw.js                 # Offline-first Service Worker cache
│   ├── hostelkhata/          # Expense tracker workspace
│   └── calories/             # Calorie & macro deficit tracker workspace
├── capacitor.config.json     # Capacitor runtime config
└── vite.config.mjs           # Multi-page production bundler config

```

---

### `// CREDITS & AI DISCLOSURE`

> Built and engineered by **[Horizon1619](https://www.google.com/search?q=https://github.com/Horizon1619)**.
> *AI assistance was utilized during development for UI/UX styling, native SQLite bridge architecture, Capacitor Android configuration, and performance optimization.*

```
