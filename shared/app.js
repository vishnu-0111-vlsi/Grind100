/**
 * GRIND100 — shared local state (missions, streaks, habits)
 * Persists in localStorage so daily progress survives refresh.
 */
(function () {
  const KEY = "grind100.v1";

  const DEFAULTS = {
    streak: 0,
    lastCommitDate: null,
    language: "en",
    examDate: "2027-03-14", // placeholder SSC CGL window — edit in Settings later
    readiness: 68,
    today: {
      date: null,
      committed: false,
      checks: [false, false, false],
      missionsDone: {},
    },
    errorVault: [],
    settings: {
      studentName: "Brother",
      exam: "SSC CGL Tier 1",
      targetRank: 100,
    },
  };

  function todayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return structuredClone(DEFAULTS);
      return { ...structuredClone(DEFAULTS), ...JSON.parse(raw) };
    } catch {
      return structuredClone(DEFAULTS);
    }
  }

  function save(state) {
    localStorage.setItem(KEY, JSON.stringify(state));
  }

  function ensureToday(state) {
    const t = todayISO();
    if (!state.today || state.today.date !== t) {
      state.today = {
        date: t,
        committed: false,
        checks: [false, false, false],
        missionsDone: {},
      };
    }
    return state;
  }

  function daysBetween(a, b) {
    const ms = Date.parse(b) - Date.parse(a);
    return Math.round(ms / 86400000);
  }

  function daysUntilExam(state) {
    const exam = state.examDate || DEFAULTS.examDate;
    return Math.max(0, daysBetween(todayISO(), exam));
  }

  function bumpStreakOnCommit(state) {
    const t = todayISO();
    if (state.lastCommitDate === t) return state;
    if (state.lastCommitDate && daysBetween(state.lastCommitDate, t) === 1) {
      state.streak = (state.streak || 0) + 1;
    } else if (!state.lastCommitDate || daysBetween(state.lastCommitDate, t) > 1) {
      state.streak = Math.max(1, state.streak ? 1 : 1);
      if (!state.lastCommitDate) state.streak = 1;
      else state.streak = 1;
    }
    state.lastCommitDate = t;
    return state;
  }

  const Grind100 = {
    getState() {
      return ensureToday(load());
    },
    setState(next) {
      save(ensureToday(next));
      window.dispatchEvent(new CustomEvent("grind100:update", { detail: next }));
    },
    daysLeft() {
      return daysUntilExam(this.getState());
    },
    setChecks(checks) {
      const s = this.getState();
      s.today.checks = checks;
      this.setState(s);
    },
    commitToday() {
      const s = this.getState();
      s.today.committed = true;
      bumpStreakOnCommit(s);
      this.setState(s);
      return s;
    },
    toggleMission(id, done) {
      const s = this.getState();
      s.today.missionsDone[id] = done;
      this.setState(s);
    },
    setLanguage(lang) {
      const s = this.getState();
      s.language = lang;
      this.setState(s);
    },
    addError(item) {
      const s = this.getState();
      s.errorVault.unshift({
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        ...item,
      });
      this.setState(s);
    },
  };

  window.Grind100 = Grind100;

  function paintDashboard() {
    const s = Grind100.getState();

    // Streak pill — match "14 DAY STREAK" style spans
    document.querySelectorAll("header .tabular-nums, header span").forEach((el) => {
      if (/DAY STREAK/i.test(el.textContent || "")) {
        el.textContent = `${s.streak || 0} DAY STREAK`;
      }
    });

    // Countdown
    const days = Grind100.daysLeft();
    document.querySelectorAll("h1, .font-headline-sm").forEach((el) => {
      if (/Days Left/i.test(el.textContent || "")) {
        el.innerHTML = el.innerHTML.replace(/\d+\s*Days Left/i, `${days} Days Left`);
      }
    });

    // Restore checkboxes on Today's Mission dashboard
    const checks = document.querySelectorAll(".commit-check");
    if (checks.length) {
      checks.forEach((box, i) => {
        box.checked = !!(s.today.checks && s.today.checks[i]);
      });
      const status = document.getElementById("commit-status");
      if (status) {
        const n = s.today.checks.filter(Boolean).length;
        status.textContent = `${n}/3 Locked`;
      }
      const btnText = document.getElementById("commit-btn-text");
      if (btnText && s.today.committed) btnText.textContent = "Committed for Today";
    }
  }

  // Override inline handlers from Stitch HTML when present
  const prevUpdate = window.updateCommitCount;
  window.updateCommitCount = function () {
    const checks = Array.from(document.querySelectorAll(".commit-check")).map((c) => c.checked);
    Grind100.setChecks(checks);
    if (typeof prevUpdate === "function") prevUpdate();
    else {
      const status = document.getElementById("commit-status");
      if (status) status.textContent = `${checks.filter(Boolean).length}/3 Locked`;
    }
  };

  const prevCommit = window.handleCommit;
  window.handleCommit = function () {
    Grind100.commitToday();
    if (typeof prevCommit === "function") prevCommit();
    else {
      const btnText = document.getElementById("commit-btn-text");
      if (btnText) btnText.textContent = "Committed for Today";
    }
    paintDashboard();
  };

  const prevLang = window.setLang;
  window.setLang = function (lang) {
    Grind100.setLanguage(lang);
    if (typeof prevLang === "function") prevLang(lang);
  };

  document.addEventListener("DOMContentLoaded", paintDashboard);
  window.addEventListener("grind100:update", paintDashboard);
})();
