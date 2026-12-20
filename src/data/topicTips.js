/** Short study notes so a topic can be completed inside the app */

export const TOPIC_TIPS = {
  pct: {
    title: "Percentages",
    points: [
      "x% of N = (x/100)×N",
      "Increase by x%: multiply by (1 + x/100)",
      "Decrease by x%: multiply by (1 − x/100)",
      "Successive +a% then −b% ≠ (a−b)% — multiply both factors",
      "If result after +x% is R, original = R / (1 + x/100)",
    ],
    pyqFocus: " successive % change, population, election votes",
  },
  ratio: {
    title: "Ratio & Proportion",
    points: [
      "A:B = a:b means A = ak, B = bk",
      "To combine A:B and B:C, make B the same number",
      "Divide amount S in a:b → first = a/(a+b)×S",
      "If A/B = C/D then AD = BC (cross multiply)",
    ],
    pyqFocus: " partnership, mixture basics, map scale",
  },
  pl: {
    title: "Profit & Loss",
    points: [
      "Profit% = (SP − CP)/CP × 100",
      "SP = CP × (1 + profit%/100)",
      "Loss% = (CP − SP)/CP × 100",
      "If sold at x% profit/loss twice, multiply factors",
      "Discount is on MRP, not always on CP",
    ],
    pyqFocus: " dishonest dealer, successive discount",
  },
  si_ci: {
    title: "SI & CI",
    points: [
      "SI = PRT/100",
      "CI amount (annual) = P(1 + r/100)^t",
      "CI = Amount − P",
      "For 2 years, CI − SI = P(r/100)^2",
    ],
    pyqFocus: " difference CI−SI, half-yearly compounding",
  },
  time_work: {
    title: "Time & Work",
    points: [
      "If A does in a days, 1 day work = 1/a",
      "Together: 1/a + 1/b",
      "Work = Rate × Time",
      "Pipes: inlet +, outlet −",
    ],
    pyqFocus: " alternate days, efficiency ratio",
  },
  speed: {
    title: "Speed Distance Time",
    points: [
      "D = S × T",
      "Average speed (same distance) ≠ arithmetic mean",
      "Same distance two speeds a,b → 2ab/(a+b)",
      "Convert km/h ↔ m/s: ×5/18 or ×18/5",
    ],
    pyqFocus: " trains, relative speed, upstream/downstream",
  },
  avg: {
    title: "Averages & Mixtures",
    points: [
      "Average = Sum / Count",
      "If one value changes by d, avg changes by d/n",
      "Alligation: differences opposite on the arms",
    ],
    pyqFocus: " weighted average, replacement",
  },
  algebra: {
    title: "Algebra basics",
    points: [
      "Linear: ax + b = c → x = (c−b)/a",
      "(a+b)² = a² + 2ab + b²",
      "(a−b)² = a² − 2ab + b²",
      "a² − b² = (a−b)(a+b)",
    ],
    pyqFocus: " identities, simple equations",
  },
  geo: {
    title: "Geometry & Mensuration",
    points: [
      "Square area = side², perimeter = 4×side",
      "Rectangle area = L×B, perimeter = 2(L+B)",
      "Circle area = πr², circumference = 2πr",
      "Triangle area = ½ × base × height",
    ],
    pyqFocus: " 2D figures, unit conversion",
  },
  di: {
    title: "Data Interpretation",
    points: [
      "Read totals and units first",
      "Percentage share = part/total × 100",
      "Compare increase = new − old",
      "Avoid calculation until question asks",
    ],
    pyqFocus: " bar/pie/table speed",
  },
  series: {
    title: "Number/Letter Series",
    points: [
      "Check difference pattern (+2,+4,+6…)",
      "Check multiply / +index hybrid",
      "Letter series: +1,+2 in alphabet positions",
    ],
    pyqFocus: " missing term, wrong term",
  },
  coding: {
    title: "Coding-Decoding",
    points: [
      "Letter ↔ position (A=1…Z=26)",
      "Reverse alphabet (A↔Z)",
      "Shift +1/+2 patterns",
    ],
    pyqFocus: " word coding, symbol coding",
  },
  blood: {
    title: "Blood Relations",
    points: [
      "Draw a tiny family tree",
      "Mother’s only daughter = herself (often)",
      "Don’t assume gender from names alone",
    ],
    pyqFocus: " pointing puzzles",
  },
  dir: {
    title: "Direction Sense",
    points: [
      "Sketch N/E/S/W",
      "Opposite moves cancel",
      "Left/right depends on facing direction",
    ],
    pyqFocus: " shortest distance",
  },
  syl: {
    title: "Syllogism",
    points: [
      "All A are B + All B are C → All A are C",
      "Some + All: be careful — ‘some’ may not convert",
      "Venn diagrams beat memorizing only",
    ],
    pyqFocus: " conclusions follow/not",
  },
  puzzle: {
    title: "Puzzles & Seating",
    points: [
      "Fix one definite person first",
      "Left/right from their perspective vs yours",
      "Mark possibilities lightly, erase as you go",
    ],
    pyqFocus: " linear seating",
  },
  ineq: {
    title: "Inequalities",
    points: [
      "Combine chains carefully: A>B≥C → A>C",
      "Opposite signs often make relation void",
      "Equal signs allow transfer",
    ],
    pyqFocus: " conclusions true/false",
  },
  analogy: {
    title: "Analogy & Classification",
    points: [
      "Find the relation: tool→use, worker→workplace",
      "Odd one out: category mismatch",
    ],
    pyqFocus: " word / number analogy",
  },
  grammar: {
    title: "Grammar",
    points: [
      "Subject-verb agreement: One of the boys is…",
      "doesn’t + V1 (base form)",
      "since/for with perfect tenses",
    ],
    pyqFocus: " error spotting, sentence improvement",
  },
  vocab: {
    title: "Vocabulary",
    points: [
      "Learn synonym + antonym pairs",
      "Use word in one own sentence",
      "Root families help memory",
    ],
    pyqFocus: " synonyms/antonyms",
  },
  rc: {
    title: "Reading Comprehension",
    points: [
      "Read question stem first sometimes",
      "Tone: objective vs emotional",
      "Don’t bring outside knowledge",
    ],
    pyqFocus: " main idea, inference",
  },
  clozer: {
    title: "Cloze / Fill blanks",
    points: [
      "Prepositions: good at, interested in",
      "Articles a/an/the by sound & specificity",
    ],
    pyqFocus: " grammar blanks",
  },
  para: {
    title: "Para jumbles",
    points: [
      "Opening = topic sentence",
      "Pronouns refer back to earlier nouns",
      "Therefore/conclusion rarely opens",
    ],
    pyqFocus: " order the sentences",
  },
  current: {
    title: "Current Affairs",
    points: [
      "Revise last 6–8 months lightly every week",
      "Link news → ministry / scheme / place",
    ],
    pyqFocus: " appointments, schemes, sports",
  },
  polity: {
    title: "Polity",
    points: [
      "Part III = Fundamental Rights",
      "President = constitutional head",
      "Parliament vs State legislature basics",
    ],
    pyqFocus: " articles, offices",
  },
  static: {
    title: "Static GK",
    points: [
      "National symbols, largest/longest facts",
      "Group related facts (rivers, parks)",
    ],
    pyqFocus: " one-liner GK",
  },
  hist: {
    title: "History",
    points: [
      "Timeline: 1857 → 1885 INC → freedom movement",
      "Connect person ↔ event ↔ year",
    ],
    pyqFocus: " modern India basics",
  },
  geo_gk: {
    title: "Geography",
    points: [
      "Rivers, soils, climates of India",
      "Map practice beats only reading",
    ],
    pyqFocus: " physical + India map",
  },
  sci: {
    title: "Science basics",
    points: [
      "Daily life physics/chem (H2O, mirrors, vitamins)",
      "Human body systems one-liners",
    ],
    pyqFocus: " general science",
  },
  economy: {
    title: "Economy",
    points: [
      "Budget presented by Finance Minister",
      "Inflation, GDP, fiscal deficit basic meanings",
    ],
    pyqFocus: " banking + budget basics",
  },
  bank_aware: {
    title: "Banking Awareness",
    points: [
      "CRR / SLR / Repo — short definitions",
      "RBI roles, public vs private banks",
    ],
    pyqFocus: " IBPS banking awareness",
  },
  ap_gk: {
    title: "AP State GK",
    points: [
      "Capital Amaravati; bifurcation 2014",
      "Districts, rivers, schemes of AP",
    ],
    pyqFocus: " state exams",
  },
  telugu: {
    title: "Telugu grammar basics",
    points: [
      "విభక్తి = case endings",
      "Revise sandhi + samasa lightly for AP papers",
    ],
    pyqFocus: " AP SI language section",
  },
};

export function tipsFor(topicId, topicName) {
  return (
    TOPIC_TIPS[topicId] || {
      title: topicName || topicId,
      points: [
        "Read theory from your notes for 15–20 min",
        "Do 10 practice questions in this app",
        "Clear Tough mock (≥80%) to mark Done",
      ],
      pyqFocus: " mixed PYQ style",
    }
  );
}
