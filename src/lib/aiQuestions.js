/**
 * Claude (Anthropic) question generation.
 * - Web: Vite proxies /anthropic → api.anthropic.com (avoids CORS)
 * - Android APK: CapacitorHttp native request (bypasses WebView CORS)
 * Falls back to local generators when no key / error / offline.
 */

import { Capacitor, CapacitorHttp } from "@capacitor/core";
import { examById } from "../data/exams.js";
import { generateDrill, generateTopicMock } from "../data/questions.js";

const MODEL = "claude-haiku-4-5-20251001";

function buildPrompt({ examName, topicLabels, subject, count, hard }) {
  const topicLine = topicLabels?.length
    ? `Topics focus: ${topicLabels.join(", ")}`
    : subject
      ? `Subject focus: ${subject}`
      : "Mixed syllabus";
  return `You are an exam coach for Indian government job tests (${examName}).
Generate exactly ${count} multiple-choice questions for aspirants.
${topicLine}
Difficulty: ${hard ? "VERY HARD (multi-step, traps, SSC CGL mains / banking PO level — not class notes easy)" : "standard practice from basics upward"}

Rules:
- Return ONLY valid JSON (no markdown fences, no commentary)
- Shape: {"questions":[{"topicId":"string","subject":"Quant|Reasoning|English|GA","q":"...","options":["A","B","C","D"],"answer":0,"explain":"short reason"}]}
- answer is the 0-based index of the correct option
- Exactly 4 options
- Questions must be original numbers/wording, suitable for ${examName}
- Prefer calculable Quant/Reasoning accuracy; for GA use well-known facts only`;
}

function parseQuestions(text) {
  let raw = text.trim();
  const fence = raw.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (fence) raw = fence[1].trim();
  const data = JSON.parse(raw);
  const list = Array.isArray(data) ? data : data.questions;
  if (!Array.isArray(list)) throw new Error("No questions array");
  return list
    .map((q, i) => {
      if (!q?.q || !Array.isArray(q.options) || q.options.length < 4) return null;
      const answer = Number(q.answer);
      if (!Number.isInteger(answer) || answer < 0 || answer > 3) return null;
      return {
        id: `ai-${Date.now()}-${i}`,
        topicId: q.topicId || "mixed",
        subject: q.subject || "Mixed",
        q: String(q.q),
        options: q.options.slice(0, 4).map(String),
        answer,
        explain: String(q.explain || ""),
        difficulty: q.difficulty || "ai",
        source: "claude",
      };
    })
    .filter(Boolean);
}

async function callClaude({ apiKey, prompt }) {
  const body = {
    model: MODEL,
    max_tokens: 4096,
    messages: [{ role: "user", content: prompt }],
  };

  if (Capacitor.isNativePlatform()) {
    const res = await CapacitorHttp.request({
      url: "https://api.anthropic.com/v1/messages",
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      data: body,
    });
    if (res.status < 200 || res.status >= 300) {
      throw new Error(`Claude HTTP ${res.status}: ${JSON.stringify(res.data).slice(0, 200)}`);
    }
    const data = typeof res.data === "string" ? JSON.parse(res.data) : res.data;
    const text = data?.content?.map((c) => c.text || "").join("\n") || "";
    if (!text) throw new Error("Empty Claude response");
    return text;
  }

  // Web via Vite proxy
  const res = await fetch("/anthropic/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Claude HTTP ${res.status}: ${errText.slice(0, 200)}`);
  }
  const data = await res.json();
  const text = data?.content?.map((c) => c.text || "").join("\n") || "";
  if (!text) throw new Error("Empty Claude response");
  return text;
}

/**
 * Try Claude, else local generators.
 * @returns {{ items: array, source: 'claude'|'local', error?: string }}
 */
export async function loadDrillQuestions({
  apiKey,
  examId,
  syllabus = [],
  topicIds,
  subject,
  count = 10,
  hard = false,
}) {
  const examName = examById(examId).name;
  const topicLabels = (topicIds || [])
    .map((id) => syllabus.find((t) => t.id === id)?.name || id)
    .filter(Boolean);

  const local = () => {
    if (topicIds?.length === 1 && hard) {
      return generateTopicMock(topicIds[0], count);
    }
    if (topicIds?.length) return generateDrill({ topicIds, limit: count, hard });
    return generateDrill({ subject, limit: count, hard });
  };

  if (!apiKey || !apiKey.startsWith("sk-ant-")) {
    return { items: local(), source: "local" };
  }

  try {
    const prompt = buildPrompt({
      examName,
      topicLabels,
      subject,
      count,
      hard,
    });
    const text = await callClaude({ apiKey, prompt });
    const items = parseQuestions(text);
    if (items.length < Math.min(5, count)) {
      throw new Error(`Only got ${items.length} valid questions`);
    }
    return { items: items.slice(0, count), source: "claude" };
  } catch (err) {
    console.warn("Claude drill failed, using local generator", err);
    return {
      items: local(),
      source: "local",
      error: err?.message || String(err),
    };
  }
}
