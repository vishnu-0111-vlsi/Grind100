/**
 * Wire secondary screen shortcuts that Stitch left as href="#" / dead buttons.
 */
(function () {
  const TOOL_LINKS = [
    { match: /error vault|mistake/i, href: "error-vault.html" },
    { match: /flashcard|formula|shortcut/i, href: "formula-flashcards.html" },
    { match: /gs hub|current affairs|daily gs/i, href: "daily-gs-hub.html" },
    { match: /flash quiz|quiz/i, href: "gs-flash-quiz.html" },
    { match: /notebook|notebooklm/i, href: "notebooklm-bridge.html" },
    { match: /playground/i, href: "playground.html" },
    { match: /mock engine|full mock|start mock/i, href: "mock-engine.html" },
    { match: /cutoff|rank predict/i, href: "cutoff-predictor.html" },
    { match: /analytics|post-test/i, href: "post-test-analytics.html" },
    { match: /alarm|focus mode/i, href: "alarms-focus.html" },
    { match: /adherence|reward|streak/i, href: "adherence-rewards.html" },
    { match: /wellness|export/i, href: "wellness-exports.html" },
    { match: /mastery gate|mastery/i, href: "mastery-gate.html" },
    { match: /mentor/i, href: "mentor-mode.html" },
    { match: /planner|plan/i, href: "adaptive-planner.html" },
    { match: /syllabus/i, href: "syllabus-tree.html" },
  ];

  function inMobile() {
    return location.pathname.includes("/mobile");
  }

  function inAdmin() {
    return location.pathname.includes("/admin");
  }

  document.addEventListener("DOMContentLoaded", () => {
    // Safety net: rewrite any leftover # bottom-nav links
    if (inMobile()) {
      const map = {
        Dashboard: "index.html",
        Syllabus: "syllabus-tree.html",
        Planner: "adaptive-planner.html",
        Mentor: "mentor-mode.html",
      };
      document.querySelectorAll("a").forEach((a) => {
        const label = (a.textContent || "").replace(/\s+/g, " ").trim();
        for (const [name, href] of Object.entries(map)) {
          if (label === name || label.endsWith(name)) {
            const cur = a.getAttribute("href") || "";
            if (!cur || cur === "#" || cur.startsWith("#")) a.setAttribute("href", href);
          }
        }
      });
    }

    // Mission play buttons → focus / mock practice
    if (inMobile()) {
      document.querySelectorAll('button[aria-label^="Start"]').forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = (btn.getAttribute("aria-label") || "mission").toLowerCase();
          if (window.Grind100) {
            Grind100.toggleMission(id, true);
          }
          // Soft toast
          toast(`Started: ${btn.getAttribute("aria-label").replace(/^Start\s+/i, "")}`);
        });
      });
    }

    // Admin footer: link Settings/Help back to overview for now
    if (inAdmin()) {
      document.querySelectorAll("a").forEach((a) => {
        const t = (a.textContent || "").trim();
        if (t === "Settings" || t === "Help") a.href = "index.html";
      });
    }

    // Inject a compact "More tools" sheet on mobile dashboard only
    if (inMobile() && /\/mobile\/?(index\.html)?$/.test(location.pathname)) {
      injectToolsFab();
    }
  });

  function toast(msg) {
    let el = document.getElementById("g100-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "g100-toast";
      el.style.cssText =
        "position:fixed;bottom:88px;left:50%;transform:translateX(-50%);z-index:60;background:#1e1f26;color:#e3e1ea;border:1px solid #00ff87;padding:10px 16px;border-radius:12px;font:600 12px Inter,sans-serif;opacity:0;transition:opacity .2s;pointer-events:none;max-width:90vw;";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.style.opacity = "1";
    clearTimeout(el._t);
    el._t = setTimeout(() => {
      el.style.opacity = "0";
    }, 1800);
  }

  function injectToolsFab() {
    if (document.getElementById("g100-tools")) return;
    const wrap = document.createElement("div");
    wrap.id = "g100-tools";
    wrap.innerHTML = `
      <button type="button" id="g100-tools-btn" aria-label="Open tools"
        style="position:fixed;right:16px;bottom:88px;z-index:55;width:48px;height:48px;border-radius:14px;background:#00ff87;color:#003919;border:0;box-shadow:0 0 18px rgba(0,255,135,.35);cursor:pointer;">
        <span class="material-symbols-outlined" style="font-variation-settings:'FILL' 1;">apps</span>
      </button>
      <div id="g100-tools-panel" hidden
        style="position:fixed;right:16px;bottom:148px;z-index:55;width:min(280px,calc(100vw - 32px));background:#1a1b21;border:1px solid #3b4b3d;border-radius:16px;padding:12px;max-height:50vh;overflow:auto;">
        <div style="font:600 12px Inter,sans-serif;color:#00ff87;margin-bottom:8px;letter-spacing:.04em;">MORE TOOLS</div>
        <div style="display:grid;gap:6px;">
          ${[
            ["Mastery Gate", "mastery-gate.html"],
            ["Error Vault", "error-vault.html"],
            ["Formula Flashcards", "formula-flashcards.html"],
            ["Daily GS Hub", "daily-gs-hub.html"],
            ["GS Flash Quiz", "gs-flash-quiz.html"],
            ["Mock Engine", "mock-engine.html"],
            ["Cutoff Predictor", "cutoff-predictor.html"],
            ["Post-Test Analytics", "post-test-analytics.html"],
            ["Alarms & Focus", "alarms-focus.html"],
            ["Adherence & Rewards", "adherence-rewards.html"],
            ["Wellness & Exports", "wellness-exports.html"],
            ["Notebook Bridge", "notebooklm-bridge.html"],
            ["Playground", "playground.html"],
          ]
            .map(
              ([label, href]) =>
                `<a href="${href}" style="display:block;padding:10px 12px;border-radius:10px;background:#121319;color:#e3e1ea;text-decoration:none;font:600 13px Inter,sans-serif;">${label}</a>`
            )
            .join("")}
          <a href="../admin/index.html" style="display:block;padding:10px 12px;border-radius:10px;background:#6001d1;color:#eaddff;text-decoration:none;font:600 13px Inter,sans-serif;">Mentor Admin →</a>
        </div>
      </div>`;
    document.body.appendChild(wrap);
    const btn = document.getElementById("g100-tools-btn");
    const panel = document.getElementById("g100-tools-panel");
    btn.addEventListener("click", () => {
      panel.hidden = !panel.hidden;
    });
    document.addEventListener("click", (e) => {
      if (!wrap.contains(e.target)) panel.hidden = true;
    });
  }
})();
