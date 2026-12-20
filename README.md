# GRIND100

Simple daily coach for government job aspirants — **SSC CGL, Banking, RRB NTPC, AP SI, AP Constable**.

Built for a student + a light mentor check (elder sibling / coach PIN), not a 20-screen demo.

## What it does

1. **Today** — 3 must-do tasks, commit, streak, exam countdown
2. **Syllabus** — mark topics todo / learning / weak / done
3. **Practice** — real MCQ drills; wrong answers go to Error Vault
4. **Errors** — mistake vault you can clear
5. **Progress** — week adherence + **Mentor PIN** view for accountability

## Run (web)

```bash
npm install
npm run dev
```

## Android APK

```bash
npm run apk:debug
# → android/app/build/outputs/apk/debug/app-debug.apk
```

Download latest from GitHub **Releases**.

### Install
1. Uninstall any older GRIND100 build
2. Install the new APK
3. Complete onboarding (name, exam, optional date, mentor PIN)

Default mentor PIN on setup: `1007` (change it during onboarding).

## Stack

Vite SPA + localStorage + Capacitor Android. No backend required.

Legacy Stitch HTML mockups remain under `mobile/` and `admin/` for reference only — the live app is `src/`.

## Claude AI questions (optional)

1. Create an API key at https://console.anthropic.com
2. In the app: **Progress → Settings → Claude API key** → paste `sk-ant-...`
3. Keep **Use Claude for new drills** on
4. Practice / Tough mock will call Claude when online; otherwise local templates

The key is stored only in this phone’s localStorage. Do not publish an APK that already has your key typed in.

