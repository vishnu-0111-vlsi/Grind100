import { buildSyllabus, examById } from "../data/exams.js";

const KEY = "grind100.v2";

const DEFAULTS = () => ({
  version: 2,
  onboarded: false,
  studentName: "",
  examId: "ssc_cgl",
  examDate: "",
  mentorPin: "1007",
  anthropicApiKey: "", // Claude key — set in Progress settings (personal use)
  preferAiQuestions: true,
  streak: 0,
  lastCommitDate: null,
  syllabus: [],
  errors: [],
  externalMarks: [], // scores from other apps/tests
  history: [], // { date, completed, total, practiced, correct }
  today: null,
});

export function todayISO() {
  const d = new Date();
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
}

function loadRaw() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULTS();
    return { ...DEFAULTS(), ...JSON.parse(raw) };
  } catch {
    return DEFAULTS();
  }
}

function save(state) {
  localStorage.setItem(KEY, JSON.stringify(state));
  window.dispatchEvent(new CustomEvent("g100:update", { detail: state }));
}

export function getState() {
  const s = loadRaw();
  // migrate older local saves
  if (Array.isArray(s.syllabus)) {
    s.syllabus = s.syllabus.map((t) => ({
      masteryPassed: false,
      lastMockPct: null,
      notesRead: false,
      practiceCount: 0,
      bestPracticePct: null,
      lastPracticePct: null,
      ...t,
      // if somehow already "done" without mastery, demote
      status: t.status === "done" && !t.masteryPassed ? "learning" : t.status,
      confidence:
        t.status === "done" && !t.masteryPassed
          ? Math.min(t.confidence ?? 0, 2)
          : t.confidence ?? 0,
    }));
  }
  return ensureToday(s);
}

export function setState(patch) {
  const next = { ...getState(), ...patch };
  save(next);
  return next;
}

export function updateState(fn) {
  const next = fn(getState());
  save(next);
  return next;
}

function daysBetween(a, b) {
  return Math.round((Date.parse(b) - Date.parse(a)) / 86400000);
}

export function daysLeft(state = getState()) {
  if (!state.examDate) return null;
  return Math.max(0, daysBetween(todayISO(), state.examDate));
}

export function ensureToday(state) {
  const t = todayISO();
  if (!state.today || state.today.date !== t) {
    state.today = buildTodayPlan(state, t);
    // Do not auto-save during read if nothing changed except ensure — but we need persistence
    // Save only if date rolled
    const prev = loadRaw();
    if (!prev.today || prev.today.date !== t) {
      localStorage.setItem(KEY, JSON.stringify(state));
    }
  }
  return state;
}

export function onboard({ studentName, examId, examDate, mentorPin }) {
  const syllabus = buildSyllabus(examId).map((t) => ({ ...t }));
  return setState({
    onboarded: true,
    studentName: studentName.trim() || "Aspirant",
    examId,
    examDate,
    mentorPin: mentorPin || "1007",
    syllabus,
    today: null,
    streak: 0,
    lastCommitDate: null,
    errors: [],
    history: [],
  });
}

export function switchExam(examId) {
  return updateState((s) => {
    // Keep progress for matching topic ids; rebuild rest
    const oldMap = Object.fromEntries(s.syllabus.map((t) => [t.id, t]));
    const nextSyllabus = buildSyllabus(examId).map((t) => {
      const prev = oldMap[t.id];
      return prev
        ? { ...t, status: prev.status, confidence: prev.confidence }
        : t;
    });
    return {
      ...s,
      examId,
      syllabus: nextSyllabus,
      today: buildTodayPlan({ ...s, examId, syllabus: nextSyllabus }, todayISO()),
    };
  });
}

function buildTodayPlan(state, date) {
  const weak = state.syllabus
    .filter((t) => t.status === "weak" || t.status === "todo" || t.confidence <= 1)
    .slice(0, 8);
  const pick = (n) => {
    if (!weak.length) return state.syllabus.slice(0, n);
    return weak.slice(0, n);
  };
  const topics = pick(3);
  while (topics.length < 3 && state.syllabus[topics.length]) {
    topics.push(state.syllabus[topics.length]);
  }

  const tasks = [
    {
      id: "t1",
      type: "study",
      title: `Study: ${topics[0]?.name || "Core topic"}`,
      meta: `${topics[0]?.subject || "General"} · 45–60 min`,
      topicId: topics[0]?.id,
      done: false,
    },
    {
      id: "t2",
      type: "practice",
      title: "Timed practice: 10 questions",
      meta: "Practice tab · aim ≥70%",
      topicId: topics[1]?.id || topics[0]?.id,
      done: false,
    },
    {
      id: "t3",
      type: "revise",
      title: `Revise weak: ${topics[2]?.name || topics[0]?.name || "Errors"}`,
      meta: "Error Vault + short notes · 25 min",
      topicId: topics[2]?.id || topics[0]?.id,
      done: false,
    },
  ];

  return {
    date,
    committed: false,
    tasks,
    practiceToday: { attempted: 0, correct: 0 },
  };
}

export function toggleTask(taskId) {
  return updateState((s) => {
    const tasks = s.today.tasks.map((t) =>
      t.id === taskId ? { ...t, done: !t.done } : t
    );
    return { ...s, today: { ...s.today, tasks } };
  });
}

export function commitToday() {
  return updateState((s) => {
    const t = todayISO();
    let streak = s.streak || 0;
    if (s.lastCommitDate !== t) {
      if (s.lastCommitDate && daysBetween(s.lastCommitDate, t) === 1) streak += 1;
      else streak = 1;
    }
    const completed = s.today.tasks.filter((x) => x.done).length;
    const history = [
      {
        date: t,
        completed,
        total: s.today.tasks.length,
        practiced: s.today.practiceToday?.attempted || 0,
        correct: s.today.practiceToday?.correct || 0,
      },
      ...s.history.filter((h) => h.date !== t),
    ].slice(0, 60);

    // Mark studied topics as learning
    const topicIds = new Set(
      s.today.tasks.filter((x) => x.done && x.topicId).map((x) => x.topicId)
    );
    const syllabus = s.syllabus.map((topic) => {
      if (!topicIds.has(topic.id)) return topic;
      if (topic.status === "todo") return { ...topic, status: "learning", confidence: Math.max(topic.confidence, 1) };
      return topic;
    });

    return {
      ...s,
      streak,
      lastCommitDate: t,
      history,
      syllabus,
      today: { ...s.today, committed: true },
    };
  });
}

/**
 * Mastery rule: status "done" is allowed ONLY if masteryPassed === true
 * (cleared a tough topic mock at the required score).
 */
export function setTopicProgress(topicId, { status, confidence }) {
  return updateState((s) => ({
    ...s,
    syllabus: s.syllabus.map((t) => {
      if (t.id !== topicId) return t;
      let nextStatus = status ?? t.status;
      let nextConf = confidence ?? t.confidence;
      if (nextStatus === "done" && !t.masteryPassed) {
        // Block fake mastery — keep learning/weak instead
        nextStatus = t.status === "done" ? "learning" : t.status;
        if (nextStatus === "todo") nextStatus = "learning";
        nextConf = Math.min(nextConf, 2);
      }
      if (t.masteryPassed && nextStatus === "done") {
        nextConf = 3;
      }
      return {
        ...t,
        status: nextStatus,
        confidence: nextConf,
      };
    }),
  }));
}

/** Pass very tough topic mock (≥80% of 12 hard Qs) → topic can be marked done */
export function recordTopicMastery(topicId, { correct, total }) {
  const pct = total ? Math.round((correct / total) * 100) : 0;
  const passed = pct >= 80;
  return updateState((s) => ({
    ...s,
    syllabus: s.syllabus.map((t) => {
      if (t.id !== topicId) return t;
      if (!passed) {
        return {
          ...t,
          status: "weak",
          confidence: Math.min(t.confidence, 1),
          lastMockPct: pct,
        };
      }
      return {
        ...t,
        masteryPassed: true,
        status: "done",
        confidence: 3,
        lastMockPct: pct,
      };
    }),
  }));
}

export function canMarkDone(topic) {
  return !!topic?.masteryPassed;
}

/** Mark study notes read inside topic workspace */
export function markTopicStudied(topicId) {
  return updateState((s) => ({
    ...s,
    syllabus: s.syllabus.map((t) => {
      if (t.id !== topicId) return t;
      return {
        ...t,
        notesRead: true,
        status: t.status === "todo" ? "learning" : t.status,
        confidence: Math.max(t.confidence || 0, 1),
      };
    }),
  }));
}

/** After finishing a topic practice drill (not necessarily mastery) */
export function recordTopicPracticeDrill(topicId, { correct, total }) {
  const pct = total ? Math.round((correct / total) * 100) : 0;
  return updateState((s) => ({
    ...s,
    syllabus: s.syllabus.map((t) => {
      if (t.id !== topicId) return t;
      const practiceCount = (t.practiceCount || 0) + 1;
      const bestPracticePct = Math.max(t.bestPracticePct || 0, pct);
      let confidence = t.confidence || 0;
      let status = t.status;
      if (pct >= 70) confidence = Math.max(confidence, 2);
      else confidence = Math.max(confidence, 1);
      if (status === "todo") status = "learning";
      if (pct < 50) status = "weak";
      return {
        ...t,
        practiceCount,
        bestPracticePct,
        lastPracticePct: pct,
        confidence: t.masteryPassed ? 3 : Math.min(confidence, 2),
        status: t.masteryPassed ? "done" : status,
      };
    }),
  }));
}

export function topicCompletion(topic) {
  const notes = !!topic.notesRead;
  const practiced = (topic.practiceCount || 0) > 0;
  const mastered = !!topic.masteryPassed;
  const steps = [notes, practiced, mastered];
  const doneSteps = steps.filter(Boolean).length;
  return {
    notes,
    practiced,
    mastered,
    doneSteps,
    totalSteps: 3,
    pct: Math.round((doneSteps / 3) * 100),
    complete: mastered, // topic fully complete only when mock cleared
  };
}

export function addExternalMark(entry) {
  return updateState((s) => ({
    ...s,
    externalMarks: [
      {
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        ...entry,
      },
      ...(s.externalMarks || []),
    ].slice(0, 100),
  }));
}

export function deleteExternalMark(id) {
  return updateState((s) => ({
    ...s,
    externalMarks: (s.externalMarks || []).filter((m) => m.id !== id),
  }));
}

export function recordPractice({ attempted, correct, wrongItems }) {
  return updateState((s) => {
    const practiceToday = {
      attempted: (s.today.practiceToday?.attempted || 0) + attempted,
      correct: (s.today.practiceToday?.correct || 0) + correct,
    };
    // auto-check practice task if 10+ attempted
    const tasks = s.today.tasks.map((t) =>
      t.type === "practice" && practiceToday.attempted >= 10
        ? { ...t, done: true }
        : t
    );
    const errors = [
      ...(wrongItems || []).map((w) => ({
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        ...w,
      })),
      ...s.errors,
    ].slice(0, 200);

    // weaken topics with mistakes
    const weakIds = new Set((wrongItems || []).map((w) => w.topicId).filter(Boolean));
    const syllabus = s.syllabus.map((t) =>
      weakIds.has(t.id)
        ? { ...t, status: "weak", confidence: Math.min(t.confidence, 1) }
        : t
    );

    return {
      ...s,
      errors,
      syllabus,
      today: { ...s.today, practiceToday, tasks },
    };
  });
}

export function addErrorManual(entry) {
  return updateState((s) => ({
    ...s,
    errors: [
      {
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        resolved: false,
        ...entry,
      },
      ...s.errors,
    ],
  }));
}

export function toggleErrorResolved(id) {
  return updateState((s) => ({
    ...s,
    errors: s.errors.map((e) =>
      e.id === id ? { ...e, resolved: !e.resolved } : e
    ),
  }));
}

export function deleteError(id) {
  return updateState((s) => ({
    ...s,
    errors: s.errors.filter((e) => e.id !== id),
  }));
}

export function readiness(state = getState()) {
  if (!state.syllabus.length) return 0;
  const score = state.syllabus.reduce((sum, t) => {
    if (t.status === "done") return sum + 3;
    if (t.status === "learning") return sum + 1 + t.confidence;
    if (t.status === "weak") return sum + 0.5;
    return sum;
  }, 0);
  const max = state.syllabus.length * 3;
  return Math.round((score / max) * 100);
}

export function weekAdherence(state = getState()) {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const iso = [
      d.getFullYear(),
      String(d.getMonth() + 1).padStart(2, "0"),
      String(d.getDate()).padStart(2, "0"),
    ].join("-");
    const hit = state.history.find((h) => h.date === iso);
    days.push({
      date: iso,
      label: d.toLocaleDateString("en-IN", { weekday: "short" }),
      committed: !!(hit && hit.completed > 0),
      completed: hit?.completed || 0,
      total: hit?.total || 3,
    });
  }
  const doneDays = days.filter((d) => d.committed).length;
  return { days, doneDays, pct: Math.round((doneDays / 7) * 100) };
}

export function examLabel(state = getState()) {
  return examById(state.examId).name;
}

export function resetAll() {
  localStorage.removeItem(KEY);
  window.dispatchEvent(new CustomEvent("g100:update", { detail: DEFAULTS() }));
}
