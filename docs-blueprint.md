# GRIND100 — Project Blueprint & Git Repo Setup

## 1. Recommended Repository Structure

```text
grind100/
├── README.md
├── package.json
├── design-system/
│   └── tokens.css              # GRIND100 Dark Neon theme tokens
├── mobile/                     # 17 Mobile App Screens (390px)
│   ├── index.html              # Today's Mission Dashboard
│   ├── syllabus-tree.html      # Syllabus Tree & Math Tracker
│   ├── adaptive-planner.html   # Adaptive Planner
│   ├── mentor-mode.html        # Mentor Mode
│   ├── mastery-gate.html       # Mastery Gate
│   ├── error-vault.html        # Error Vault
│   ├── formula-flashcards.html # Formula & Shortcut Flashcards
│   ├── daily-gs-hub.html       # Daily GS Hub
│   ├── gs-flash-quiz.html      # GS Flash Quiz
│   ├── notebooklm-bridge.html  # NotebookLM Bridge
│   ├── playground.html         # Playground
│   ├── mock-engine.html        # Mock Engine
│   ├── cutoff-predictor.html   # Cutoff & Rank Predictor
│   ├── post-test-analytics.html# Post-Test Analytics
│   ├── alarms-focus.html       # Alarms & Focus Mode
│   ├── adherence-rewards.html  # Adherence & Rewards
│   └── wellness-exports.html   # Wellness & Exports
└── admin/                      # 5 Mentor Web Admin Screens (Desktop)
    ├── index.html              # Mentor Web Admin Dashboard (Overview)
    ├── student-detail.html     # Student Detail & Error Inspector
    ├── study-plans.html        # Study Plans & Adaptive Templates
    ├── reschedules.html        # Reschedules & Queue Management
    └── roast-config.html       # Roast & Guardrail Config
```

---

## 2. How to Export the HTML Files into Your Repo

1. Click any screen on the **Stitch Canvas** to select it.
2. Click **⟨/⟩ View Code** in the floating toolbar.
3. Copy or download the HTML/CSS and save it to the matching file path above.

---

## 3. Initialize Your Git Repository

```bash
mkdir grind100 && cd grind100
git init
# Add your exported HTML files into mobile/ and admin/
git add .
git commit -m "feat: add GRIND100 22-screen UI (mobile + mentor web admin)"
```

---

## 4. Next Steps to Build the App

1. **Wire Navigation:** Connect `BottomNavBar` (`Dashboard`, `Syllabus`, `Planner`, `Mentor`) in `mobile/` and `SideNavBar` (`Overview`, `Students`, `Study Plans`, `Reschedules`, `Roast Config`) in `admin/`.
2. **Add Backend & Auth:** Connect Supabase, Firebase, or a Node/Python API for user auth, streaks, Error Vault items, mock test scoring, and Mentor Web Admin data.
3. **Package as Android APK (Optional):**
   ```bash
   npm install @capacitor/core @capacitor/cli @capacitor/android
   npx cap add android
   npx cap sync
   # Open android/ in Android Studio -> Build -> Build APK(s)
   ```
