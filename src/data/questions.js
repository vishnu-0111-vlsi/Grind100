/**
 * Practice bank + generators.
 * Quant drills create NEW numbers each run; other subjects shuffle a larger static pool.
 */

function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick(arr) {
  return arr[rand(0, arr.length - 1)];
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function mcq(topicId, subject, q, correct, wrongs, explain, difficulty = "normal") {
  const options = shuffle([correct, ...wrongs].map(String));
  return {
    id: `${topicId}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    topicId,
    subject,
    q,
    options,
    answer: options.indexOf(String(correct)),
    explain,
    difficulty,
  };
}

/** Generators create fresh values every call */
const GENERATORS = {
  numbers(hard = false) {
    const n = hard ? rand(100000, 9999999) : rand(1000, 99999);
    const s = String(n);
    const posFromRight = hard ? rand(2, Math.min(5, s.length - 1)) : 1; // tens or higher
    const idx = s.length - 1 - posFromRight;
    const digit = Number(s[idx]);
    const place = 10 ** posFromRight;
    const placeName =
      { 1: "tens", 2: "hundreds", 3: "thousands", 4: "ten-thousands", 5: "lakhs" }[
        posFromRight
      ] || `10^${posFromRight}`;
    const correct = digit * place;
    return mcq(
      "numbers",
      "Quant",
      `In the number ${n}, what is the place value of the digit in the ${placeName} place?`,
      correct,
      [digit, place, digit + place],
      `${placeName} digit is ${digit} → ${digit}×${place}=${correct}.`,
      hard ? "hard" : "normal"
    );
  },
  fractions(hard = false) {
    const a = rand(1, 5);
    const b = rand(a + 1, 9);
    const c = rand(1, 5);
    const d = b;
    if (hard) {
      // a/b + c/d with different denominators
      const b2 = rand(2, 7);
      const d2 = rand(2, 7);
      const a2 = rand(1, b2 - 1);
      const c2 = rand(1, d2 - 1);
      const num = a2 * d2 + c2 * b2;
      const den = b2 * d2;
      const g = (x, y) => (y ? g(y, x % y) : x);
      const gg = g(num, den);
      const correct = `${num / gg}/${den / gg}`;
      return mcq(
        "fractions",
        "Quant",
        `${a2}/${b2} + ${c2}/${d2} = ? (lowest terms)`,
        correct,
        [`${num}/${den}`, `${a2 + c2}/${b2 + d2}`, `${a2 + c2}/${b2}`],
        `Common denominator ${den}: ${(a2 * d2)}/${den}+${(c2 * b2)}/${den}=${correct}.`,
        "hard"
      );
    }
    const correct = `${a + c}/${b}`;
    return mcq(
      "fractions",
      "Quant",
      `${a}/${b} + ${c}/${d} = ?`,
      correct,
      [`${a + c}/${b + d}`, `${a + c}/${b * 2}`, `${Math.abs(a - c)}/${b}`],
      `Same denominator → add numerators: ${correct}.`
    );
  },
  lcm_hcf(hard = false) {
    const a = hard ? rand(12, 36) : rand(4, 18);
    const b = hard ? rand(12, 40) : rand(4, 18);
    const g = (x, y) => (y ? g(y, x % y) : Math.abs(x));
    const hcf = g(a, b);
    const lcm = (a * b) / hcf;
    if (pick([true, false])) {
      return mcq("lcm_hcf", "Quant", `HCF of ${a} and ${b} is:`, hcf, [lcm, a - b, Math.min(a, b)], `HCF(${a},${b})=${hcf}.`, hard ? "hard" : "normal");
    }
    return mcq("lcm_hcf", "Quant", `LCM of ${a} and ${b} is:`, lcm, [hcf, a * b, a + b], `LCM=a×b/HCF=${lcm}.`, hard ? "hard" : "normal");
  },
  integers(hard = false) {
    const a = hard ? rand(-30, 30) : rand(-12, 12);
    const b = hard ? rand(-20, 20) : rand(-9, 9);
    const correct = a - b;
    return mcq(
      "integers",
      "Quant",
      `${a} − (${b}) = ?`,
      correct,
      [a + b, b - a, -correct],
      `${a}−(${b})=${correct}.`,
      hard ? "hard" : "normal"
    );
  },
  pct(hard = false) {
    if (hard) {
      // Very tough: two successive changes then find original from final
      const orig = rand(200, 800);
      const p1 = pick([10, 12, 15, 20, 25]);
      const p2 = pick([8, 10, 12, 16, 20]);
      const final = Math.round(orig * (1 + p1 / 100) * (1 - p2 / 100));
      return mcq(
        "pct",
        "Quant",
        `A number is increased by ${p1}% and then decreased by ${p2}% to become ${final}. Original number (approx)?`,
        orig,
        [final, Math.round(final / (1 + p1 / 100)), Math.round(final * (1 + (p1 - p2) / 100))],
        `Work backwards: ${final}/[(1+${p1}/100)(1-${p2}/100)] ≈ ${orig}.`,
        "hard"
      );
    }
    const n = rand(80, 500);
    const p = pick([5, 8, 10, 12, 15, 20, 25]);
    const mode = pick(["of", "inc", "dec"]);
    if (mode === "of") {
      const correct = Math.round((p / 100) * n);
      return mcq("pct", "Quant", `What is ${p}% of ${n}?`, correct, [correct + 10, correct - 5, Math.round(n / p)], `${p}% of ${n} = ${correct}.`);
    }
    if (mode === "inc") {
      const final = Math.round(n * (1 + p / 100));
      return mcq("pct", "Quant", `${n} increased by ${p}% becomes:`, final, [n + p, Math.round(n * (p / 100)), n + 2 * p], `${n}×(1+${p}/100)=${final}.`);
    }
    const orig = rand(200, 600);
    const final = Math.round(orig * (1 + p / 100));
    return mcq("pct", "Quant", `A number increased by ${p}% becomes ${final}. Original number?`, orig, [final - p, Math.round(final * (p / 100)), final], `x×(1+${p}/100)=${final} → x=${orig}.`);
  },

  ratio(hard = false) {
    if (hard) {
      const a = rand(2, 5);
      const b = rand(3, 7);
      const c = rand(2, 6);
      // A:B = a:b, B:C = b:c → A:C
      const ac = `${a * b}:${b * c}`;
      // wait A:B=a:b and B:C=b:c means B common already if second ratio starts with b
      const b2 = rand(2, 6);
      const c2 = rand(3, 8);
      // A:B = a:b , B:C = b2:c2 → A:C = a*b2 : b*c2
      const correct = `${a * b2}:${b * c2}`;
      return mcq(
        "ratio",
        "Quant",
        `If A:B = ${a}:${b} and B:C = ${b2}:${c2}, then A:C = ?`,
        correct,
        [`${a}:${c2}`, `${a * b2}:${c2}`, `${a}:${b * c2}`],
        `Make B common → A:C = ${correct}.`,
        "hard"
      );
    }
    const a = rand(2, 6);
    const b = a + rand(1, 4);
    const total = a + b;
    const amount = total * rand(10, 40);
    const partA = (amount / total) * a;
    return mcq("ratio", "Quant", `Divide ₹${amount} in ratio ${a}:${b}. First share is:`, partA, [amount - partA, amount / a, a * b], `First = ${a}/${total} × ${amount} = ${partA}.`);
  },

  pl(hard = false) {
    const cp = hard ? rand(450, 1200) : rand(100, 500);
    const p = pick(hard ? [12, 15, 18, 20, 25] : [10, 12, 15, 20]);
    const sp = Math.round(cp * (1 + p / 100));
    if (pick([true, false])) {
      return mcq("pl", "Quant", `CP = ₹${cp}, SP = ₹${sp}. Profit % ?`, p, [p + 5, p - 3, Math.round((sp - cp) / sp * 100)], `Profit%=(${sp}-${cp})/${cp}×100=${p}%.`, hard ? "hard" : "normal");
    }
    return mcq("pl", "Quant", `CP = ₹${cp}, profit ${p}%. SP is:`, sp, [cp + p, cp * p, sp + 20], `SP=CP×(1+p/100)=${sp}.`, hard ? "hard" : "normal");
  },

  si_ci(hard = false) {
    const p = hard ? rand(2500, 8000) : rand(1000, 4000);
    const r = pick([5, 8, 10, 12]);
    const t = hard ? pick([2, 3]) : 2;
    if (hard && pick([true, false])) {
      // CI 2 years
      const amt = Math.round(p * Math.pow(1 + r / 100, 2));
      const ci = amt - p;
      return mcq("si_ci", "Quant", `CI on ₹${p} at ${r}% p.a. for 2 years (compounded annually) is:`, ci, [Math.round((p * r * 2) / 100), ci + r, Math.round(p * r * r / 100)], `Amount=P(1+r/100)^2 → CI=${ci}.`, "hard");
    }
    const si = Math.round((p * r * t) / 100);
    return mcq("si_ci", "Quant", `SI on ₹${p} at ${r}% p.a. for ${t} years is:`, si, [si + 50, Math.round(p * r / 100), p + si], `SI=PRT/100=${si}.`, hard ? "hard" : "normal");
  },

  time_work(hard = false) {
    const a = hard ? rand(8, 16) : rand(6, 12);
    const b = a + rand(2, 8);
    const together = (a * b) / (a + b);
    const correct = Number.isInteger(together) ? together : Math.round(together * 10) / 10;
    return mcq(
      "time_work",
      "Quant",
      `A finishes in ${a} days, B in ${b} days. Together they finish in how many days?`,
      correct,
      [Math.round((a + b) / 2), a - 2, b - a],
      `1/${a}+1/${b}=${correct} days.`,
      hard ? "hard" : "normal"
    );
  },

  speed(hard = false) {
    const speed = hard ? rand(40, 90) : rand(30, 70);
    const time = hard ? pick([2.5, 3, 3.5, 4]) : pick([2, 3, 4]);
    const dist = speed * time;
    return mcq("speed", "Quant", `Speed ${speed} km/h for ${time} h. Distance?`, dist, [speed + time, dist + 10, speed * Math.floor(time)], `D=S×T=${dist} km.`, hard ? "hard" : "normal");
  },

  avg(hard = false) {
    if (hard) {
      const n = 5;
      const nums = Array.from({ length: n }, () => rand(10, 50));
      const avg = nums.reduce((a, b) => a + b, 0) / n;
      // new avg if one replaced
      const old = nums[0];
      const neu = old + rand(5, 20);
      const newAvg = avg + (neu - old) / n;
      const correct = Math.round(newAvg * 10) / 10;
      return mcq("avg", "Quant", `Avg of ${n} numbers is ${avg}. If ${old} is replaced by ${neu}, new average is:`, correct, [avg + 1, neu, Math.round(avg)], `Change in avg = (${neu}-${old})/${n}.`, "hard");
    }
    const a = rand(10, 40);
    const b = rand(10, 40);
    const c = rand(10, 40);
    const d = rand(10, 40);
    const avg = (a + b + c + d) / 4;
    return mcq("avg", "Quant", `Average of ${a}, ${b}, ${c}, ${d} is:`, avg, [avg + 2, (a + b) / 2, a + b + c + d], `Sum/4=${avg}.`);
  },

  series(hard = false) {
    if (hard) {
      let x = rand(2, 5);
      const seq = [x];
      for (let i = 1; i < 5; i++) {
        x = x * 2 + i;
        seq.push(x);
      }
      const next = x * 2 + 5;
      return mcq("series", "Reasoning", `Find next: ${seq.join(", ")}, ?`, next, [next - 2, x + 5, seq[0] * 10], `Pattern: ×2 + position index → ${next}.`, "hard");
    }
    const start = rand(2, 9);
    const seq = [start];
    let d = 2;
    for (let i = 0; i < 4; i++) {
      seq.push(seq[seq.length - 1] + d);
      d += 2;
    }
    const next = seq[seq.length - 1] + d;
    return mcq("series", "Reasoning", `Find next: ${seq.join(", ")}, ?`, next, [next + 2, next - 4, seq[0] + next], `Differences increase by +2 → ${next}.`);
  },

  coding() {
    const word = pick(["CAT", "DOG", "BAT", "PEN", "SUN", "MAP"]);
    const sum = [...word].reduce((s, ch) => s + (ch.charCodeAt(0) - 64), 0);
    const w2 = pick(["RAT", "TAP", "NET", "BAG", "LID"]);
    const sum2 = [...w2].reduce((s, ch) => s + (ch.charCodeAt(0) - 64), 0);
    return mcq("coding", "Reasoning", `If ${word} = ${sum} (A=1…Z=26), then ${w2} = ?`, sum2, [sum2 + 1, sum, sum2 - 2], `Letter-position sum of ${w2} = ${sum2}.`);
  },

  blood() {
    return pick([
      mcq("blood", "Reasoning", "A is B's sister. C is B's mother. D is C's father. How is A related to D?", "Granddaughter", ["Daughter", "Sister", "Niece"], "D is maternal grandfather → A is granddaughter."),
      mcq("blood", "Reasoning", "Pointing to a man, a woman says: 'His mother is the only daughter of my mother.' How is the woman related to the man?", "Mother", ["Aunt", "Sister", "Grandmother"], "Only daughter of her mother = herself → she is his mother."),
    ]);
  },

  syl() {
    return pick([
      mcq("syl", "Reasoning", "All pens are books. Some books are desks. Conclusions: I. Some pens are desks. II. Some desks are books.", "Only II", ["Only I", "Both", "Neither"], "Only II follows."),
      mcq("syl", "Reasoning", "All cats are dogs. All dogs are animals. Conclusion: All cats are animals.", "True", ["False", "Doubtful", "Cannot say"], "All A are B, all B are C → all A are C."),
    ]);
  },

  dir() {
    const n = rand(3, 7);
    const e = rand(2, 6);
    return mcq("dir", "Reasoning", `A walks ${n} km north, then ${e} km east, then ${n} km south. How far from start?`, `${e} km east`, [`${n} km`, `${e} km west`, `${n + e} km`], `North & south cancel → ${e} km east.`);
  },

  ineq() {
    return mcq("ineq", "Reasoning", "If A > B ≥ C = D < E, which is true?", "A > D", ["A < D", "B = E", "C > E"], "A > B ≥ C = D → A > D.");
  },

  analogy() {
    return pick([
      mcq("analogy", "Reasoning", "Book : Reading :: Fork : ?", "Eating", ["Drawing", "Writing", "Stirring"], "Tool related to its primary use."),
      mcq("analogy", "Reasoning", "Doctor : Hospital :: Teacher : ?", "School", ["Office", "Court", "Clinic"], "Professional : workplace."),
    ]);
  },

  grammar() {
    return pick([
      mcq("grammar", "English", "Choose the correct sentence:", "He doesn't like tea.", ["He don't like tea.", "He doesn't likes tea.", "He not like tea."], "doesn't + base verb."),
      mcq("grammar", "English", "Choose the correct sentence:", "She has been working since morning.", ["She is working since morning.", "She has working since morning.", "She works since morning."], "Present perfect continuous with since."),
      mcq("grammar", "English", "Spot the error pattern — correct form:", "One of the boys is absent.", ["One of the boys are absent.", "One of the boy is absent.", "One of boys is absent."], "One of + plural noun + singular verb."),
    ]);
  },

  vocab() {
    return pick([
      mcq("vocab", "English", "Synonym of 'Rapid' is:", "Quick", ["Slow", "Lazy", "Dull"], "Rapid = quick/fast."),
      mcq("vocab", "English", "Antonym of 'Scarce' is:", "Abundant", ["Rare", "Little", "Narrow"], "Scarce ↔ abundant."),
      mcq("vocab", "English", "Synonym of 'Benevolent' is:", "Kind", ["Cruel", "Angry", "Weak"], "Benevolent = kind/generous."),
    ]);
  },

  current() {
    return pick([
      mcq("current", "GA", "The Reserve Bank of India was established in:", "1935", ["1947", "1950", "1921"], "RBI established in 1935."),
      mcq("current", "GA", "GST was introduced in India in which year?", "2017", ["2015", "2016", "2018"], "GST came into effect on 1 July 2017."),
    ]);
  },

  polity() {
    return pick([
      mcq("polity", "GA", "Who is the constitutional head of India?", "President", ["Prime Minister", "Chief Justice", "Speaker"], "President is constitutional head."),
      mcq("polity", "GA", "Fundamental Rights are in which part of the Constitution?", "Part III", ["Part I", "Part IV", "Part V"], "Part III — Fundamental Rights."),
    ]);
  },

  ap_gk() {
    return pick([
      mcq("ap_gk", "GA", "The capital of Andhra Pradesh (official) is:", "Amaravati", ["Vijayawada", "Visakhapatnam", "Tirupati"], "Amaravati is the official capital."),
      mcq("ap_gk", "GA", "Andhra Pradesh was bifurcated in which year?", "2014", ["2012", "2015", "2010"], "AP Reorganisation Act — 2014."),
    ]);
  },

  bank_aware() {
    return pick([
      mcq("bank_aware", "GA", "CRR in banking stands for:", "Cash Reserve Ratio", ["Credit Rating Ratio", "Current Rate Return", "Central Reserve Rate"], "Cash Reserve Ratio."),
      mcq("bank_aware", "GA", "Which is a public sector bank?", "State Bank of India", ["HDFC Bank", "ICICI Bank", "Axis Bank"], "SBI is a public sector bank."),
    ]);
  },

  static() {
    return pick([
      mcq("static", "GA", "The largest planet in the solar system is:", "Jupiter", ["Earth", "Mars", "Saturn"], "Jupiter is the largest."),
      mcq("static", "GA", "National song of India is:", "Vande Mataram", ["Jana Gana Mana", "Saare Jahan Se Achha", "None"], "Vande Mataram is the national song."),
    ]);
  },

  hist() {
    return mcq("hist", "GA", "The Indian National Congress was founded in:", "1885", ["1857", "1905", "1942"], "INC founded in 1885.");
  },

  geo_gk() {
    return mcq("geo_gk", "GA", "Which is the longest river in India?", "Ganga", ["Yamuna", "Godavari", "Narmada"], "Ganga is the longest in India.");
  },

  sci() {
    return mcq("sci", "GA", "The chemical formula of water is:", "H2O", ["CO2", "O2", "NaCl"], "Water = H2O.");
  },

  economy() {
    return mcq("economy", "GA", "Who presents the Union Budget in India?", "Finance Minister", ["RBI Governor", "President", "NITI Aayog CEO"], "Finance Minister presents the Budget.");
  },

  puzzle() {
    return mcq("puzzle", "Reasoning", "Five friends sit in a row facing north. A is left of B but right of C. D is right of B. Who is in the middle?", "B", ["A", "C", "D"], "Order C-A-B-D-(E) style → B middle among first four pattern; with 5, typical: C A B D E → B middle.");
  },

  algebra(hard = false) {
    const a = rand(2, 9);
    const b = rand(3, 12);
    const x = rand(2, 10);
    const rhs = a * x + b;
    return mcq("algebra", "Quant", `Solve: ${a}x + ${b} = ${rhs}. x = ?`, x, [x + 1, b, a], `${a}x=${rhs - b} → x=${x}.`, hard ? "hard" : "normal");
  },

  geo(hard = false) {
    const side = rand(4, 14);
    if (pick([true, false])) {
      const area = side * side;
      return mcq("geo", "Quant", `Area of a square side ${side} cm is:`, area, [4 * side, 2 * side, side * 3], `Area=side²=${area}.`, hard ? "hard" : "normal");
    }
    const l = rand(5, 15);
    const w = rand(3, 10);
    return mcq("geo", "Quant", `Perimeter of rectangle ${l}×${w} is:`, 2 * (l + w), [l * w, l + w, 2 * l * w], `P=2(L+W)=${2 * (l + w)}.`, hard ? "hard" : "normal");
  },

  di(hard = false) {
    const a = rand(20, 50);
    const b = rand(20, 50);
    const c = rand(20, 50);
    const total = a + b + c;
    const correct = Math.round((a / total) * 100);
    return mcq("di", "Quant", `In a chart, A=${a}, B=${b}, C=${c}. A's percentage share ≈`, correct, [correct + 5, Math.round((b / total) * 100), a], `A/total×100≈${correct}%.`, hard ? "hard" : "normal");
  },

  telugu() {
    return mcq("telugu", "GA", "In Telugu grammar, 'విభక్తి' relates to:", "Case endings", ["Tenses only", "Punctuation", "Synonyms"], "విభక్తి = case system.");
  },

  rc() {
    return mcq("rc", "English", "Tone of a passage that only lists facts without opinion is usually:", "Objective", ["Sarcastic", "Emotional", "Biased"], "Fact-only tone is objective.");
  },

  clozer() {
    return mcq("clozer", "English", "She is good ___ mathematics.", "at", ["in", "on", "with"], "good at + subject.");
  },

  para() {
    return mcq("para", "English", "Best opening for a paragraph on pollution:", "Pollution is a growing threat to public health.", ["Therefore factories must close.", "In conclusion rivers are clean.", "For example my uncle."], "Topic sentence introduces the theme.");
  },
};

const TOPIC_SUBJECT = {
  numbers: "Quant",
  fractions: "Quant",
  lcm_hcf: "Quant",
  integers: "Quant",
  pct: "Quant",
  ratio: "Quant",
  pl: "Quant",
  si_ci: "Quant",
  time_work: "Quant",
  speed: "Quant",
  avg: "Quant",
  algebra: "Quant",
  geo: "Quant",
  di: "Quant",
  series: "Reasoning",
  coding: "Reasoning",
  blood: "Reasoning",
  dir: "Reasoning",
  syl: "Reasoning",
  puzzle: "Reasoning",
  ineq: "Reasoning",
  analogy: "Reasoning",
  grammar: "English",
  vocab: "English",
  rc: "English",
  clozer: "English",
  para: "English",
  static: "GA",
  current: "GA",
  polity: "GA",
  hist: "GA",
  geo_gk: "GA",
  sci: "GA",
  economy: "GA",
  bank_aware: "GA",
  ap_gk: "GA",
  telugu: "GA",
};

function generateOne(topicId, hard = false) {
  const gen = GENERATORS[topicId];
  if (!gen) {
    // fallback: any generator
    const keys = Object.keys(GENERATORS);
    return GENERATORS[pick(keys)](hard);
  }
  try {
    return gen(hard);
  } catch {
    return GENERATORS.pct(hard);
  }
}

export function generateDrill({ topicIds, subject, limit = 10, hard = false }) {
  const items = [];
  const pool = topicIds?.length
    ? topicIds
    : subject
      ? Object.keys(TOPIC_SUBJECT).filter((id) => {
          const s = TOPIC_SUBJECT[id];
          if (subject === "Quant") return s === "Quant";
          if (subject === "Reasoning") return s === "Reasoning";
          if (subject === "English") return s === "English";
          if (subject === "GA") return s === "GA";
          return true;
        })
      : Object.keys(GENERATORS);

  for (let i = 0; i < limit; i++) {
    const topicId = pool[i % pool.length];
    items.push(generateOne(topicId, hard));
  }
  return shuffle(items);
}

/** Very tough topic mock — longer + always hard variants */
export function generateTopicMock(topicId, limit = 12) {
  return Array.from({ length: limit }, () => generateOne(topicId, true));
}

// Back-compat helpers used by older calls
export function questionsForTopics(topicIds, limit = 10) {
  return generateDrill({ topicIds, limit, hard: false });
}

export function questionsBySubject(subject, limit = 10) {
  return generateDrill({ subject, limit, hard: false });
}
