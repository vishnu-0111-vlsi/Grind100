import { EXAMS, examById } from "./data/exams.js";
import { tipsFor } from "./data/topicTips.js";
import { lessonFor } from "./data/mathLessons.js";
import { loadDrillQuestions } from "./lib/aiQuestions.js";
import * as store from "./lib/store.js";

const app = document.getElementById("app");
let route = "today";
let mentorUnlocked = false;
let activeTopicId = null; // syllabus topic workspace
let practiceSession = null; // { items, index, answers, mode, topicId, source }
let practiceLoading = null; // string message while Claude generates
let toastTimer;

function toast(msg) {
  let el = document.getElementById("toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "toast";
    el.className = "toast";
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 1800);
}

function go(r) {
  route = r;
  if (r !== "syllabus") activeTopicId = null;
  if (r !== "practice") {
    practiceSession = null;
    practiceLoading = null;
  }
  render();
}

window.addEventListener("g100:update", () => render());

function render() {
  const state = store.getState();
  if (!state.onboarded) {
    app.innerHTML = renderOnboarding();
    bindOnboarding();
    return;
  }
  app.innerHTML = `
    ${renderScreen(state)}
    ${renderNav()}
  `;
  bindScreen(state);
  bindNav();
}

/* ---------- Onboarding ---------- */
function renderOnboarding() {
  return `
  <div class="onboard">
    <div class="pill">GOVERNMENT JOB COACH</div>
    <h1>GRIND100</h1>
    <p class="muted" style="margin-bottom:22px">
      Simple daily system for SSC CGL, Banking, RRB, AP SI & Constable —
      what to study today, practice, fix mistakes, and keep a streak.
    </p>
    <div class="field">
      <label>Your name</label>
      <input id="name" placeholder="e.g. Ravi" maxlength="40" />
    </div>
    <div class="field">
      <label>Target exam</label>
      <select id="exam">
        ${EXAMS.map((e) => `<option value="${e.id}">${e.name}</option>`).join("")}
      </select>
    </div>
    <div class="field">
      <label>Exam date (optional)</label>
      <input id="examDate" type="date" />
    </div>
    <div class="field">
      <label>Mentor PIN (for your brother to share progress with you)</label>
      <input id="pin" type="password" inputmode="numeric" value="1007" maxlength="8" />
    </div>
    <button class="btn btn-primary" id="start">Start grinding</button>
  </div>`;
}

function bindOnboarding() {
  document.getElementById("start").onclick = () => {
    const studentName = document.getElementById("name").value;
    const examId = document.getElementById("exam").value;
    const examDate = document.getElementById("examDate").value;
    const mentorPin = document.getElementById("pin").value || "1007";
    store.onboard({ studentName, examId, examDate, mentorPin });
    route = "today";
    toast("Let's go. One day at a time.");
    render();
  };
}

/* ---------- Nav ---------- */
function renderNav() {
  const items = [
    ["today", "◎", "Today"],
    ["syllabus", "☰", "Learn"],
    ["practice", "▶", "Drill"],
    ["marks", "#", "Marks"],
    ["errors", "!", "Errors"],
    ["progress", "★", "More"],
  ];
  return `<nav class="nav">${items
    .map(
      ([id, ico, label]) =>
        `<button data-route="${id}" class="${route === id ? "active" : ""}"><span class="ico">${ico}</span>${label}</button>`
    )
    .join("")}</nav>`;
}

function bindNav() {
  document.querySelectorAll(".nav button").forEach((b) => {
    b.onclick = () => go(b.dataset.route);
  });
}

/* ---------- Screens ---------- */
function renderScreen(state) {
  switch (route) {
    case "syllabus":
      return renderSyllabus(state);
    case "practice":
      return renderPractice(state);
    case "marks":
      return renderMarks(state);
    case "errors":
      return renderErrors(state);
    case "progress":
      return renderProgress(state);
    default:
      return renderToday(state);
  }
}

function bindScreen(state) {
  switch (route) {
    case "syllabus":
      return bindSyllabus();
    case "practice":
      return bindPractice(state);
    case "marks":
      return bindMarks();
    case "errors":
      return bindErrors();
    case "progress":
      return bindProgress(state);
    default:
      return bindToday();
  }
}

/* Today */
function renderToday(state) {
  const left = store.daysLeft(state);
  const ready = store.readiness(state);
  const done = state.today.tasks.filter((t) => t.done).length;
  const exam = examById(state.examId);
  return `
  <section class="screen">
    <div class="topbar">
      <div class="brand"><i>◆</i> GRIND100</div>
      <div class="pill">${state.streak || 0} DAY STREAK</div>
    </div>

    <div class="card">
      <div class="hero">
        <div class="ring" style="--p:${ready}"><span>${ready}%<small>ready</small></span></div>
        <div>
          <div class="muted" style="font-size:11px;font-weight:700;letter-spacing:.06em;color:var(--green)">AIR 100 PATH · ${exam.short}</div>
          <h2 style="font-size:20px;margin:4px 0 8px">Hi ${escapeHtml(state.studentName)}</h2>
          <p class="muted" style="margin:0">
            ${left == null ? "Set exam date in Progress" : `<b style="color:var(--green)">${left}</b> days to exam`}
            · ${done}/3 tasks today
          </p>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="row" style="margin-bottom:10px">
        <h2>Today's 3 must-dos</h2>
        <span class="muted">${done}/3</span>
      </div>
      <div class="stack">
        ${state.today.tasks
          .map(
            (t) => `
          <div class="task ${t.done ? "done" : ""}">
            <input type="checkbox" data-task="${t.id}" ${t.done ? "checked" : ""} />
            <div style="flex:1">
              <div class="task-title">${escapeHtml(t.title)}</div>
              <div class="task-meta">${escapeHtml(t.meta)}</div>
              ${
                t.topicId
                  ? `<button class="btn btn-ghost btn-sm" style="margin-top:8px" data-open-today-topic="${t.topicId}">Open topic to complete</button>`
                  : ""
              }
            </div>
          </div>`
          )
          .join("")}
      </div>
      <div style="height:12px"></div>
      <button class="btn btn-primary" id="commit" ${state.today.committed ? "disabled" : ""}>
        ${state.today.committed ? "Committed for today" : "I commit"}
      </button>
      <p class="muted" style="margin:10px 0 0;text-align:center">Commit locks today's accountability into your streak.</p>
    </div>

    <div class="card">
      <h2>Quick actions</h2>
      <div class="stack">
        <button class="btn btn-ghost" data-go="practice">Start 10-question drill</button>
        <button class="btn btn-ghost" data-go="errors">Review error vault</button>
      </div>
    </div>
  </section>`;
}

function bindToday() {
  document.querySelectorAll("[data-task]").forEach((el) => {
    el.onchange = () => {
      store.toggleTask(el.dataset.task);
      toast(el.checked ? "Nice. Keep going." : "Unchecked");
    };
  });
  const commit = document.getElementById("commit");
  if (commit) {
    commit.onclick = () => {
      const s = store.getState();
      const done = s.today.tasks.filter((t) => t.done).length;
      if (done === 0) {
        toast("Tick at least one task before committing");
        return;
      }
      store.commitToday();
      toast(`Committed · streak ${store.getState().streak}`);
    };
  }
  document.querySelectorAll("[data-go]").forEach((b) => {
    b.onclick = () => go(b.dataset.go);
  });
  document.querySelectorAll("[data-open-today-topic]").forEach((b) => {
    b.onclick = () => {
      activeTopicId = b.dataset.openTodayTopic;
      go("syllabus");
      activeTopicId = b.dataset.openTodayTopic;
      render();
    };
  });
}

/* Syllabus + Topic workspace (complete a topic fully inside the app) */
function renderSyllabus(state) {
  if (activeTopicId) return renderTopicWorkspace(state, activeTopicId);

  const subjects = [...new Set(state.syllabus.map((t) => t.subject))];
  const mastered = state.syllabus.filter((t) => t.masteryPassed).length;
  return `
  <section class="screen">
    <div class="topbar">
      <h1 style="font-size:22px">Syllabus</h1>
      <span class="muted">${mastered}/${state.syllabus.length} done</span>
    </div>
    <p class="muted" style="margin-top:0">
      Weak in maths? Start <b>Quant/Arithmetic Foundation</b> (Class 6+).
      Each topic: real-life examples + formula derivation → practice → <b>very tough mock</b>.
    </p>
    ${subjects
      .map((sub) => {
        const topics = state.syllabus.filter((t) => t.subject === sub);
        return `
        <div class="card">
          <h2>${escapeHtml(sub)}</h2>
          <div class="stack">
            ${topics
              .map((t) => {
                const c = store.topicCompletion(t);
                return `
                <button class="topic" data-open-topic="${t.id}" style="width:100%;text-align:left;cursor:pointer">
                  <div class="row">
                    <div>
                      <div style="font-weight:600">${escapeHtml(t.name)}</div>
                      <div class="muted" style="font-size:12px;margin-top:2px">
                        ${c.doneSteps}/3 steps · ${labelStatus(t.status)}
                        ${t.lastMockPct != null ? ` · mock ${t.lastMockPct}%` : ""}
                      </div>
                    </div>
                    <span class="badge">${t.masteryPassed ? "done" : "open"}</span>
                  </div>
                  <div class="bar" style="margin-top:8px"><i style="width:${c.pct}%"></i></div>
                </button>`;
              })
              .join("")}
          </div>
        </div>`;
      })
      .join("")}
  </section>`;
}

function renderTopicWorkspace(state, topicId) {
  const t = state.syllabus.find((x) => x.id === topicId);
  if (!t) {
    activeTopicId = null;
    return renderSyllabus(state);
  }
  const tips = tipsFor(t.id, t.name);
  const lesson = lessonFor(t.id);
  const c = store.topicCompletion(t);
  return `
  <section class="screen">
    <div class="topbar">
      <button class="btn btn-ghost btn-sm" id="topic-back">← Learn</button>
      <span class="badge">${escapeHtml(t.subject)}</span>
    </div>
    <h1 style="font-size:22px;margin-bottom:6px">${escapeHtml(t.name)}</h1>
    <p class="muted" style="margin-top:0">
      ${lesson ? `<b style="color:var(--green)">${escapeHtml(lesson.classLevel)}</b> · ` : ""}
      Finish this topic here: basics → practice → very tough mock.
    </p>

    <div class="card">
      <h2>Progress ${c.doneSteps}/3</h2>
      <div class="stack" style="margin-top:8px">
        <div class="row"><span>1. Study (examples + formulas)</span><span class="badge">${c.notes ? "done" : "todo"}</span></div>
        <div class="row"><span>2. Practice drill</span><span class="badge">${c.practiced ? "done" : "todo"}</span></div>
        <div class="row"><span>3. Very tough mock ≥80%</span><span class="badge">${c.mastered ? "done" : "locked"}</span></div>
      </div>
      <div class="bar" style="margin-top:12px"><i style="width:${c.pct}%"></i></div>
      ${
        c.complete
          ? `<p style="color:var(--green);font-weight:700;margin:12px 0 0">Topic complete. Mastered.</p>`
          : `<p class="muted" style="margin:12px 0 0">Done unlocks only after the very tough mock.</p>`
      }
    </div>

    <div class="card">
      <h2>Step 1 · Learn from basics</h2>
      ${
        lesson
          ? `
        <p class="muted" style="margin:0 0 8px;font-weight:700;color:var(--amber)">Where we use this in real life</p>
        <ul class="muted" style="margin:0 0 12px;padding-left:18px;line-height:1.5">
          ${lesson.realLife.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}
        </ul>
        ${lesson.formulas
          .map(
            (f) => `
          <div style="background:#0d0e14;border-radius:12px;padding:12px;margin-bottom:10px;border:1px solid rgba(0,255,135,.2)">
            <div style="font-weight:700">${escapeHtml(f.name)}</div>
            <div style="color:var(--green);font-family:var(--display);margin:6px 0">${escapeHtml(f.formula)}</div>
            <div class="muted" style="font-size:13px"><b>How derived:</b> ${escapeHtml(f.derive)}</div>
          </div>`
          )
          .join("")}
        <p class="muted" style="margin:0 0 8px;font-weight:700">Key points</p>
        <ul class="muted" style="margin:0;padding-left:18px;line-height:1.55">
          ${lesson.points.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}
        </ul>`
          : `
        <p class="muted" style="margin:0 0 8px">Focus: ${escapeHtml(tips.pyqFocus)}</p>
        <ul class="muted" style="margin:0;padding-left:18px;line-height:1.55">
          ${tips.points.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}
        </ul>`
      }
      <button class="btn ${t.notesRead ? "btn-ghost" : "btn-primary"}" id="topic-studied" style="margin-top:12px;width:100%">
        ${t.notesRead ? "Study marked done" : "Mark study done"}
      </button>
    </div>

    <div class="card">
      <h2>Step 2 · Practice this topic</h2>
      <p class="muted">
        10 questions on <b>${escapeHtml(t.name)}</b> only (builds from basics).
        ${t.lastPracticePct != null ? `Last score: ${t.lastPracticePct}%` : "Not practiced yet."}
        ${t.practiceCount ? ` · runs: ${t.practiceCount}` : ""}
      </p>
      <button class="btn btn-primary" id="topic-practice" style="width:100%">Start topic practice</button>
    </div>

    <div class="card">
      <h2>Step 3 · Very tough mock</h2>
      <p class="muted">
        12 hard questions. Trap options. Need <b>≥80%</b> to mark Done.
        ${t.lastMockPct != null ? `Last mock: ${t.lastMockPct}%` : "No mock yet."}
      </p>
      <button class="btn ${t.masteryPassed ? "btn-ghost" : "btn-primary"}" id="topic-mock" style="width:100%">
        ${t.masteryPassed ? "Retake very tough mock" : "Start very tough mock"}
      </button>
    </div>
  </section>`;
}

function labelStatus(s) {
  return (
    {
      todo: "Not started",
      learning: "In progress",
      weak: "Needs revision",
      done: "Mastered",
    }[s] || s
  );
}

function bindSyllabus() {
  document.querySelectorAll("[data-open-topic]").forEach((btn) => {
    btn.onclick = () => {
      activeTopicId = btn.dataset.openTopic;
      render();
    };
  });

  const back = document.getElementById("topic-back");
  if (back) {
    back.onclick = () => {
      activeTopicId = null;
      render();
    };
  }

  const studied = document.getElementById("topic-studied");
  if (studied) {
    studied.onclick = () => {
      store.markTopicStudied(activeTopicId);
      toast("Notes done · next: practice");
    };
  }

  const practice = document.getElementById("topic-practice");
  if (practice) {
    practice.onclick = () => {
      const topicId = activeTopicId;
      route = "practice";
      startDrillAsync({
        topicIds: [topicId],
        hard: false,
        count: 10,
        mode: "topic-practice",
        topicId,
        loadingMsg: "Building topic practice…",
      });
    };
  }

  const mock = document.getElementById("topic-mock");
  if (mock) {
    mock.onclick = () => {
      const topicId = activeTopicId;
      route = "practice";
      startDrillAsync({
        topicIds: [topicId],
        hard: true,
        count: 12,
        mode: "mastery",
        topicId,
        loadingMsg: "Building VERY tough mock…",
      });
    };
  }
}

/* Marks — log scores from other apps / offline tests */
function renderMarks(state) {
  const marks = state.externalMarks || [];
  return `
  <section class="screen">
    <div class="topbar"><h1 style="font-size:22px">Marks</h1></div>
    <p class="muted">Add scores from Testbook, Oliveboard, official mocks, school tests — anything outside this app.</p>

    <div class="card">
      <h2>Add external score</h2>
      <div class="field"><label>Test / app name</label>
        <input id="mark-name" placeholder="e.g. Testbook SSC CGL mock 12" />
      </div>
      <div class="field"><label>Subject (optional)</label>
        <input id="mark-subject" placeholder="e.g. Quant / Full mock" />
      </div>
      <div class="row" style="gap:10px">
        <div class="field" style="flex:1;margin:0"><label>Marks scored</label>
          <input id="mark-scored" type="number" inputmode="decimal" placeholder="132" />
        </div>
        <div class="field" style="flex:1;margin:0"><label>Out of</label>
          <input id="mark-total" type="number" inputmode="decimal" placeholder="200" />
        </div>
      </div>
      <div class="field" style="margin-top:12px"><label>Date</label>
        <input id="mark-date" type="date" value="${store.todayISO()}" />
      </div>
      <div class="field"><label>Note (optional)</label>
        <textarea id="mark-note" placeholder="Weak in DI / silly mistakes in %"></textarea>
      </div>
      <button class="btn btn-primary" id="mark-save">Save marks</button>
    </div>

    <div class="card">
      <h2>History (${marks.length})</h2>
      ${
        marks.length
          ? marks
              .map((m) => {
                const pct =
                  m.total > 0 ? Math.round((Number(m.scored) / Number(m.total)) * 100) : 0;
                return `
            <div class="list-item">
              <div>
                <div style="font-weight:600">${escapeHtml(m.name)}</div>
                <div class="muted" style="font-size:12px;margin-top:4px">
                  ${escapeHtml(m.date || "")}${m.subject ? " · " + escapeHtml(m.subject) : ""}
                  · <b style="color:var(--green)">${m.scored}/${m.total}</b> (${pct}%)
                  ${m.note ? " · " + escapeHtml(m.note) : ""}
                </div>
              </div>
              <button class="btn btn-danger btn-sm" data-del-mark="${m.id}">Del</button>
            </div>`;
              })
              .join("")
          : `<div class="empty">No external marks yet. After any outside mock, log it here in 20 seconds.</div>`
      }
    </div>
  </section>`;
}

function bindMarks() {
  document.getElementById("mark-save").onclick = () => {
    const name = document.getElementById("mark-name").value.trim();
    const subject = document.getElementById("mark-subject").value.trim();
    const scored = Number(document.getElementById("mark-scored").value);
    const total = Number(document.getElementById("mark-total").value);
    const date = document.getElementById("mark-date").value;
    const note = document.getElementById("mark-note").value.trim();
    if (!name || !(scored >= 0) || !(total > 0)) {
      toast("Enter test name, scored marks, and out of");
      return;
    }
    store.addExternalMark({ name, subject, scored, total, date, note });
    toast("Marks saved");
  };
  document.querySelectorAll("[data-del-mark]").forEach((b) => {
    b.onclick = () => {
      store.deleteExternalMark(b.dataset.delMark);
      toast("Deleted");
    };
  });
}

/* Practice */
function renderPractice(state) {
  if (practiceLoading) {
    return `
    <section class="screen">
      <div class="card" style="margin-top:40px;text-align:center">
        <h2>Generating…</h2>
        <p class="muted">${escapeHtml(practiceLoading)}</p>
        <p class="muted" style="margin-top:12px">Uses Claude when API key is set · otherwise local templates</p>
      </div>
    </section>`;
  }
  if (practiceSession) return renderPracticeActive(practiceSession);

  const weak = state.syllabus.filter((t) => t.status === "weak" || t.confidence <= 1);
  const locked = state.syllabus.filter((t) => !t.masteryPassed);
  const hasKey = !!(state.anthropicApiKey && state.anthropicApiKey.startsWith("sk-ant-"));
  return `
  <section class="screen">
    <div class="topbar"><h1 style="font-size:22px">Practice</h1></div>
    <p class="muted">
      ${
        hasKey && state.preferAiQuestions
          ? "Claude will invent a fresh set when online. Local templates are backup."
          : "Local templates create fresh Quant numbers. Add a Claude API key in Progress for AI questions."
      }
      Wrong answers go to Error Vault. Topic <b>Done</b> needs Tough mock ≥80% on Syllabus.
    </p>
    <div class="card">
      <h2>Quick drill ${hasKey && state.preferAiQuestions ? '<span class="badge">Claude on</span>' : '<span class="badge">Local</span>'}</h2>
      <div class="stack">
        <button class="btn btn-primary" id="drill-weak">10 Q · weak topics</button>
        <button class="btn btn-ghost" id="drill-quant">10 Q · Quant / Maths</button>
        <button class="btn btn-ghost" id="drill-reason">10 Q · Reasoning</button>
        <button class="btn btn-ghost" id="drill-eng">10 Q · English</button>
        <button class="btn btn-ghost" id="drill-ga">10 Q · GA / GK</button>
      </div>
      <p class="muted" style="margin:12px 0 0">
        Today: ${state.today.practiceToday?.attempted || 0} attempted ·
        ${state.today.practiceToday?.correct || 0} correct
        ${weak.length ? `· ${weak.length} weak topics` : ""}
        · ${locked.length} topics need tough-mock mastery
      </p>
    </div>
  </section>`;
}

function renderPracticeActive(session) {
  const i = session.index;
  const q = session.items[i];
  const answered = session.answers[i];
  const done = i >= session.items.length;
  if (done) {
    const correct = session.answers.filter((a, idx) => a === session.items[idx].answer).length;
    const total = session.items.length;
    const pct = Math.round((correct / total) * 100);
    const isMastery = session.mode === "mastery";
    const isTopicPractice = session.mode === "topic-practice";
    const topic = store.getState().syllabus.find((t) => t.id === session.topicId);
    let masteryMsg = "";
    if (isMastery) {
      masteryMsg =
        pct >= 80
          ? `<p style="color:var(--green);font-weight:700">Mastery unlocked for ${escapeHtml(topic?.name || "topic")}. Topic marked Done.</p>`
          : `<p style="color:var(--danger);font-weight:700">Need 80%+. You scored ${pct}%. Keep practicing this topic.</p>`;
    } else if (isTopicPractice) {
      masteryMsg = `<p class="muted">Topic practice saved${pct >= 70 ? " · looking good — try Tough mock next" : " · revise notes and retry"}.</p>`;
    }
    const backLabel =
      isMastery || isTopicPractice ? "Back to topic" : "Back to Practice";
    return `
    <section class="screen">
      <div class="card">
        <h2>${isMastery ? "Tough mock complete" : isTopicPractice ? "Topic practice complete" : "Drill complete"}</h2>
        <p class="muted">Score: <b style="color:var(--green)">${correct}/${total}</b> (${pct}%)
          · source: ${session.source === "claude" ? "Claude" : "Local"}</p>
        ${masteryMsg}
        <button class="btn btn-primary" id="practice-back">${backLabel}</button>
      </div>
    </section>`;
  }
  return `
  <section class="screen">
    <div class="topbar">
      <h1 style="font-size:18px">Q ${i + 1}/${session.items.length}</h1>
      <button class="btn btn-ghost btn-sm" id="practice-quit">Quit</button>
    </div>
    <div class="card">
      <div class="badge" style="margin-bottom:10px">${escapeHtml(q.subject)} · ${escapeHtml(q.topicId)}</div>
      <h2 style="font-size:17px;line-height:1.35;margin-bottom:14px">${escapeHtml(q.q)}</h2>
      <div class="opts">
        ${q.options
          .map((opt, idx) => {
            let cls = "opt";
            if (answered != null) {
              if (idx === q.answer) cls += " correct";
              else if (idx === answered) cls += " wrong";
            }
            return `<button class="${cls}" data-ans="${idx}" ${answered != null ? "disabled" : ""}>${escapeHtml(opt)}</button>`;
          })
          .join("")}
      </div>
      ${
        answered != null
          ? `<p class="muted" style="margin-top:12px">${escapeHtml(q.explain)}</p>
             <button class="btn btn-primary" id="practice-next" style="margin-top:12px">Next</button>`
          : ""
      }
    </div>
  </section>`;
}

async function startDrillAsync({
  topicIds,
  subject,
  hard = false,
  count = 10,
  mode = "drill",
  topicId = null,
  loadingMsg = "Generating questions…",
} = {}) {
  const state = store.getState();
  practiceSession = null;
  practiceLoading = loadingMsg;
  render();
  try {
    const useAi = state.preferAiQuestions !== false;
    const result = await loadDrillQuestions({
      apiKey: useAi ? state.anthropicApiKey : "",
      examId: state.examId,
      syllabus: state.syllabus,
      topicIds,
      subject,
      count,
      hard,
    });
    if (!result.items.length) {
      toast("No questions available");
      practiceLoading = null;
      render();
      return;
    }
    practiceSession = {
      items: result.items,
      index: 0,
      answers: [],
      mode,
      topicId,
      source: result.source,
    };
    if (result.source === "claude") toast("Claude set ready");
    else if (result.error) toast("AI unavailable · local set");
    else toast("Local generated set");
  } catch (e) {
    toast("Could not start drill");
    console.error(e);
  } finally {
    practiceLoading = null;
    render();
  }
}

function bindPractice(state) {
  const startWeak = () => {
    const ids = state.syllabus
      .filter((t) => t.status === "weak" || t.confidence <= 1)
      .map((t) => t.id);
    startDrillAsync({
      topicIds: ids.length ? ids : state.syllabus.map((t) => t.id),
      loadingMsg: "Building weak-topic drill…",
    });
  };
  const map = {
    "drill-weak": startWeak,
    "drill-quant": () =>
      startDrillAsync({ subject: "Quant", loadingMsg: "Building Quant drill…" }),
    "drill-reason": () =>
      startDrillAsync({ subject: "Reasoning", loadingMsg: "Building Reasoning drill…" }),
    "drill-eng": () =>
      startDrillAsync({ subject: "English", loadingMsg: "Building English drill…" }),
    "drill-ga": () =>
      startDrillAsync({ subject: "GA", loadingMsg: "Building GA drill…" }),
  };
  Object.entries(map).forEach(([id, fn]) => {
    const el = document.getElementById(id);
    if (el) el.onclick = fn;
  });

  const quit = document.getElementById("practice-quit");
  if (quit) quit.onclick = () => {
    practiceSession = null;
    render();
  };
  const back = document.getElementById("practice-back");
  if (back) {
    back.onclick = () => {
      const mode = practiceSession?.mode;
      const topicId = practiceSession?.topicId;
      practiceSession = null;
      if (mode === "mastery" || mode === "topic-practice") {
        route = "syllabus";
        activeTopicId = topicId || activeTopicId;
      } else {
        route = "practice";
      }
      render();
    };
  }

  // Auto-apply results when completion screen first shows
  if (
    practiceSession &&
    practiceSession.index >= practiceSession.items.length &&
    !practiceSession._resultApplied
  ) {
    practiceSession._resultApplied = true;
    const correct = practiceSession.answers.filter(
      (a, idx) => a === practiceSession.items[idx].answer
    ).length;
    const total = practiceSession.items.length;
    if (practiceSession.mode === "mastery" && practiceSession.topicId) {
      store.recordTopicMastery(practiceSession.topicId, { correct, total });
    } else if (practiceSession.mode === "topic-practice" && practiceSession.topicId) {
      store.recordTopicPracticeDrill(practiceSession.topicId, { correct, total });
    }
  }

  document.querySelectorAll("[data-ans]").forEach((btn) => {
    btn.onclick = () => {
      if (!practiceSession) return;
      const idx = Number(btn.dataset.ans);
      const q = practiceSession.items[practiceSession.index];
      practiceSession.answers[practiceSession.index] = idx;
      const wrongItems = [];
      if (idx !== q.answer) {
        wrongItems.push({
          question: q.q,
          topicId: q.topicId,
          subject: q.subject,
          yourAnswer: q.options[idx],
          correctAnswer: q.options[q.answer],
          explain: q.explain,
          resolved: false,
        });
      }
      store.recordPractice({
        attempted: 1,
        correct: idx === q.answer ? 1 : 0,
        wrongItems,
      });
      render();
    };
  });

  const next = document.getElementById("practice-next");
  if (next) {
    next.onclick = () => {
      practiceSession.index += 1;
      render();
    };
  }
}

/* Errors */
function renderErrors(state) {
  const open = state.errors.filter((e) => !e.resolved);
  const closed = state.errors.filter((e) => e.resolved);
  return `
  <section class="screen">
    <div class="topbar"><h1 style="font-size:22px">Error Vault</h1></div>
    <p class="muted">Every wrong practice question lands here. Clear them before mocks.</p>

    <div class="card">
      <h2>Add mistake manually</h2>
      <div class="field"><label>Question / topic</label><input id="err-q" placeholder="e.g. SI vs CI confusion" /></div>
      <div class="field"><label>Note / correct idea</label><textarea id="err-note" placeholder="Why you missed it + formula"></textarea></div>
      <button class="btn btn-primary" id="err-add">Save to vault</button>
    </div>

    <div class="card">
      <h2>Open (${open.length})</h2>
      ${
        open.length
          ? open
              .map(
                (e) => `
        <div class="list-item">
          <div>
            <div style="font-weight:600">${escapeHtml(e.question)}</div>
            <div class="muted" style="font-size:12px;margin-top:4px">
              ${e.subject ? escapeHtml(e.subject) + " · " : ""}${e.correctAnswer ? "Ans: " + escapeHtml(e.correctAnswer) : ""}
              ${e.explain ? " · " + escapeHtml(e.explain) : ""}
              ${e.note ? " · " + escapeHtml(e.note) : ""}
            </div>
          </div>
          <div class="stack" style="gap:6px">
            <button class="btn btn-ghost btn-sm" data-resolve="${e.id}">Fixed</button>
            <button class="btn btn-danger btn-sm" data-del="${e.id}">Del</button>
          </div>
        </div>`
              )
              .join("")
          : `<div class="empty">No open errors. Practice to fill this — empty vault after drills means you're sharp.</div>`
      }
    </div>

    ${
      closed.length
        ? `<div class="card"><h2>Cleared (${closed.length})</h2>
      ${closed
        .slice(0, 8)
        .map(
          (e) =>
            `<div class="list-item"><div class="muted">${escapeHtml(e.question)}</div>
             <button class="btn btn-ghost btn-sm" data-resolve="${e.id}">Reopen</button></div>`
        )
        .join("")}</div>`
        : ""
    }
  </section>`;
}

function bindErrors() {
  document.getElementById("err-add").onclick = () => {
    const question = document.getElementById("err-q").value.trim();
    const note = document.getElementById("err-note").value.trim();
    if (!question) {
      toast("Write the mistake first");
      return;
    }
    store.addErrorManual({ question, note, subject: "Manual" });
    toast("Saved to vault");
  };
  document.querySelectorAll("[data-resolve]").forEach((b) => {
    b.onclick = () => store.toggleErrorResolved(b.dataset.resolve);
  });
  document.querySelectorAll("[data-del]").forEach((b) => {
    b.onclick = () => {
      store.deleteError(b.dataset.del);
      toast("Deleted");
    };
  });
}

/* Progress + Mentor */
function renderProgress(state) {
  const week = store.weekAdherence(state);
  const ready = store.readiness(state);
  const weak = state.syllabus.filter((t) => t.status === "weak").slice(0, 5);
  const exam = examById(state.examId);

  return `
  <section class="screen">
    <div class="topbar"><h1 style="font-size:22px">Progress</h1></div>

    <div class="stat-grid" style="margin-bottom:12px">
      <div class="stat"><span>Streak</span><b>${state.streak}</b></div>
      <div class="stat"><span>Readiness</span><b>${ready}%</b></div>
      <div class="stat"><span>Week done</span><b>${week.doneDays}/7</b></div>
      <div class="stat"><span>Errors open</span><b>${state.errors.filter((e) => !e.resolved).length}</b></div>
    </div>

    <div class="card">
      <h2>This week</h2>
      <div class="chips" style="margin-top:8px">
        ${week.days
          .map(
            (d) =>
              `<span class="chip ${d.committed ? "on" : ""}">${d.label}${d.committed ? " ✓" : ""}</span>`
          )
          .join("")}
      </div>
      <p class="muted" style="margin:10px 0 0">${week.pct}% adherence · target ≥5/7 days</p>
    </div>

    <div class="card">
      <h2>Weak topics</h2>
      ${
        weak.length
          ? `<div class="stack">${weak
              .map(
                (t) =>
                  `<div class="row"><span>${escapeHtml(t.name)}</span><span class="badge">${escapeHtml(t.subject)}</span></div>`
              )
              .join("")}</div>`
          : `<p class="muted">No weak tags yet. Missed practice Qs will appear here.</p>`
      }
    </div>

    <div class="card">
      <h2>Settings</h2>
      <div class="field"><label>Exam</label>
        <select id="set-exam">
          ${EXAMS.map(
            (e) =>
              `<option value="${e.id}" ${state.examId === e.id ? "selected" : ""}>${e.name}</option>`
          ).join("")}
        </select>
      </div>
      <div class="field"><label>Exam date</label>
        <input type="date" id="set-date" value="${state.examDate || ""}" />
      </div>
      <div class="field"><label>Your name</label>
        <input id="set-name" value="${escapeHtml(state.studentName)}" />
      </div>
      <div class="field">
        <label>Claude API key (Anthropic)</label>
        <input id="set-apikey" type="password" placeholder="sk-ant-..." value="${escapeHtml(state.anthropicApiKey || "")}" autocomplete="off" />
      </div>
      <label class="task" style="margin-bottom:12px">
        <input type="checkbox" id="set-prefer-ai" ${state.preferAiQuestions !== false ? "checked" : ""} />
        <div>
          <div class="task-title">Use Claude for new drills</div>
          <div class="task-meta">Off = local templates only. Key stays on this phone.</div>
        </div>
      </label>
      <button class="btn btn-ghost" id="save-settings">Save settings</button>
      <button class="btn btn-ghost" id="refresh-syllabus" style="margin-top:8px;width:100%">Refresh syllabus (add Class-6 maths foundation)</button>
      <p class="muted" style="margin:10px 0 0">Get a key at console.anthropic.com · personal/family use only (don’t share the APK publicly with your key inside).</p>
    </div>

    <div class="card">
      <h2>Mentor check <span class="badge">for elder brother / coach</span></h2>
      <p class="muted">You enter the PIN to see accountability. Student keeps studying in other tabs.</p>
      ${
        mentorUnlocked
          ? renderMentorPanel(state, week, ready, exam)
          : `<div class="field"><label>Mentor PIN</label>
             <input id="mentor-pin" type="password" inputmode="numeric" placeholder="PIN" />
             </div>
             <button class="btn btn-primary" id="mentor-unlock">Unlock mentor view</button>`
      }
    </div>

    <button class="btn btn-danger" id="reset" style="width:100%;margin-top:8px">Reset all data</button>
  </section>`;
}

function renderMentorPanel(state, week, ready, exam) {
  const todayDone = state.today.tasks.filter((t) => t.done).length;
  return `
    <div class="stack" style="margin-top:8px">
      <div class="stat-grid">
        <div class="stat"><span>Student</span><b style="font-size:16px">${escapeHtml(state.studentName)}</b></div>
        <div class="stat"><span>Exam</span><b style="font-size:16px">${escapeHtml(exam.short)}</b></div>
      </div>
      <p class="muted" style="margin:0">
        Today: ${todayDone}/3 tasks · committed: <b>${state.today.committed ? "YES" : "NO"}</b><br/>
        Streak ${state.streak} · Week ${week.doneDays}/7 · Readiness ${ready}% ·
        Open errors ${state.errors.filter((e) => !e.resolved).length}
      </p>
      <p class="muted" style="margin:0">
        Coach tip: if committed is NO after 9pm, send one short message — not a lecture.
      </p>
      <button class="btn btn-ghost btn-sm" id="mentor-lock">Lock mentor view</button>
    </div>`;
}

function bindProgress(state) {
  const save = document.getElementById("save-settings");
  if (save) {
    save.onclick = () => {
      const examId = document.getElementById("set-exam").value;
      const examDate = document.getElementById("set-date").value;
      const studentName = document.getElementById("set-name").value.trim();
      const anthropicApiKey = document.getElementById("set-apikey").value.trim();
      const preferAiQuestions = document.getElementById("set-prefer-ai").checked;
      if (examId !== state.examId) store.switchExam(examId);
      store.setState({
        examDate,
        studentName: studentName || state.studentName,
        anthropicApiKey,
        preferAiQuestions,
      });
      toast(
        anthropicApiKey.startsWith("sk-ant-")
          ? "Saved · Claude ready for drills"
          : "Saved · local generators only"
      );
    };
  }
  const refreshSyl = document.getElementById("refresh-syllabus");
  if (refreshSyl) {
    refreshSyl.onclick = () => {
      store.switchExam(store.getState().examId);
      toast("Syllabus refreshed · foundation maths added");
    };
  }
  const unlock = document.getElementById("mentor-unlock");
  if (unlock) {
    unlock.onclick = () => {
      const pin = document.getElementById("mentor-pin").value;
      if (pin === state.mentorPin) {
        mentorUnlocked = true;
        toast("Mentor view open");
        render();
      } else toast("Wrong PIN");
    };
  }
  const lock = document.getElementById("mentor-lock");
  if (lock) {
    lock.onclick = () => {
      mentorUnlocked = false;
      render();
    };
  }
  const reset = document.getElementById("reset");
  if (reset) {
    reset.onclick = () => {
      if (confirm("Reset all progress on this phone?")) {
        store.resetAll();
        mentorUnlocked = false;
        route = "today";
        render();
      }
    };
  }
}

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

render();
