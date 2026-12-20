# GRIND100

Daily habit + government exam prep coach for ambitious students (SSC CGL and similar). Built from the Stitch **GRIND100 Exam Prep Coach** design pack: 17 mobile screens + 5 mentor admin screens, wired into a runnable web app.

## Quick start

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`):

- `/` — choose Student App or Mentor Admin
- `/mobile/` — Today's Mission dashboard (phone UI)
- `/admin/` — Mentor web admin (desktop UI)

Progress (streaks, today's commits) saves in the browser via `localStorage`.

## What's inside

```text
grind100/
├── index.html                 # Launch hub
├── mobile/                    # 17 student screens
├── admin/                     # 5 mentor screens
├── shared/app.js              # Streaks, commits, local state
├── shared/nav.js              # Tools menu + mission hooks
└── design-system/             # Tokens + DESIGN.md
```

### Student (bottom nav)

Dashboard · Syllabus · Planner · Mentor — plus More Tools (FAB) for mocks, error vault, GS hub, flashcards, focus mode, and more.

### Mentor admin (sidebar)

Overview · Students · Study Plans · Reschedules · Roast Config

## Make it a phone app (optional)

```bash
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap init Grind100 com.grind100.app --web-dir dist
npm run build
npx cap add android
npx cap sync
```

Then open `android/` in Android Studio and build an APK.

## Customize for your brother

Edit defaults in `shared/app.js`:

- `examDate` — days-left countdown
- `settings.studentName` / `settings.exam` / `settings.targetRank`

## Notes

- Screens are Stitch HTML + Tailwind CDN (faithful to the design). Logic is layered on top without rewriting every screen to React yet.
- No backend yet — mentor admin is UI-ready for later Supabase/Firebase wiring.

## Android APK

A sideloadable debug APK is in [`releases/GRIND100-debug.apk`](releases/GRIND100-debug.apk).

### Install on your phone
1. Download `GRIND100-debug.apk` from this repo (Releases folder on GitHub).
2. On Android: allow **Install from unknown sources** for your browser/Files app.
3. Open the APK and install.
4. Launch **GRIND100**.

### Rebuild the APK yourself
```bash
npm install
npm run apk:debug
# output: android/app/build/outputs/apk/debug/app-debug.apk
```

Requires JDK 21+ and Android SDK (`ANDROID_HOME`).

