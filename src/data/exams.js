/** Exam profiles + compact syllabus trees for GRIND100 */

export const EXAMS = [
  {
    id: "ssc_cgl",
    name: "SSC CGL",
    short: "CGL",
    subjects: ["Quant", "Reasoning", "English", "GA"],
  },
  {
    id: "banking",
    name: "Banking (IBPS/SBI)",
    short: "Bank",
    subjects: ["Quant", "Reasoning", "English", "GA"],
  },
  {
    id: "rrb",
    name: "RRB NTPC",
    short: "RRB",
    subjects: ["Maths", "Reasoning", "General Awareness"],
  },
  {
    id: "ap_si",
    name: "AP SI",
    short: "AP SI",
    subjects: ["Arithmetic", "Reasoning", "English", "Telugu/GK"],
  },
  {
    id: "ap_constable",
    name: "AP Constable",
    short: "APC",
    subjects: ["Arithmetic", "Reasoning", "General Studies"],
  },
];

const COMMON_QUANT = [
  { id: "pct", name: "Percentages" },
  { id: "ratio", name: "Ratio & Proportion" },
  { id: "pl", name: "Profit & Loss" },
  { id: "si_ci", name: "SI & CI" },
  { id: "time_work", name: "Time & Work" },
  { id: "speed", name: "Speed Distance Time" },
  { id: "avg", name: "Averages & Mixtures" },
  { id: "algebra", name: "Algebra basics" },
  { id: "geo", name: "Geometry & Mensuration" },
  { id: "di", name: "Data Interpretation" },
];

const COMMON_REASONING = [
  { id: "series", name: "Number/Letter Series" },
  { id: "coding", name: "Coding-Decoding" },
  { id: "blood", name: "Blood Relations" },
  { id: "dir", name: "Direction Sense" },
  { id: "syl", name: "Syllogism" },
  { id: "puzzle", name: "Puzzles & Seating" },
  { id: "ineq", name: "Inequalities" },
  { id: "analogy", name: "Analogy & Classification" },
];

const COMMON_ENGLISH = [
  { id: "grammar", name: "Grammar (Error spotting)" },
  { id: "vocab", name: "Vocabulary & Synonyms" },
  { id: "rc", name: "Reading Comprehension" },
  { id: "clozer", name: "Cloze / Fill blanks" },
  { id: "para", name: "Para jumbles" },
];

const COMMON_GA = [
  { id: "static", name: "Static GK" },
  { id: "current", name: "Current Affairs" },
  { id: "polity", name: "Polity" },
  { id: "hist", name: "History" },
  { id: "geo_gk", name: "Geography" },
  { id: "sci", name: "Science basics" },
  { id: "economy", name: "Economy / Banking awareness" },
];

function pack(subject, topics) {
  return topics.map((t) => ({
    ...t,
    subject,
    status: "todo", // todo | learning | weak | done
    confidence: 0, // 0-3
    masteryPassed: false, // done only after tough topic mock ≥80%
    lastMockPct: null,
  }));
}

export function buildSyllabus(examId) {
  switch (examId) {
    case "banking":
      return [
        ...pack("Quant", COMMON_QUANT),
        ...pack("Reasoning", COMMON_REASONING),
        ...pack("English", COMMON_ENGLISH),
        ...pack("GA", [
          ...COMMON_GA.filter((t) => t.id !== "hist"),
          { id: "bank_aware", name: "Banking Awareness" },
        ]),
      ];
    case "rrb":
      return [
        ...pack("Maths", COMMON_QUANT.filter((t) => t.id !== "di")),
        ...pack("Reasoning", COMMON_REASONING),
        ...pack("General Awareness", COMMON_GA),
      ];
    case "ap_si":
      return [
        ...pack("Arithmetic", COMMON_QUANT.slice(0, 8)),
        ...pack("Reasoning", COMMON_REASONING),
        ...pack("English", COMMON_ENGLISH.slice(0, 4)),
        ...pack("Telugu/GK", [
          { id: "ap_gk", name: "AP State GK" },
          { id: "current", name: "Current Affairs" },
          { id: "polity", name: "Polity" },
          { id: "telugu", name: "Telugu grammar basics" },
        ]),
      ];
    case "ap_constable":
      return [
        ...pack("Arithmetic", COMMON_QUANT.slice(0, 7)),
        ...pack("Reasoning", COMMON_REASONING.slice(0, 6)),
        ...pack("General Studies", [
          { id: "ap_gk", name: "AP State GK" },
          { id: "current", name: "Current Affairs" },
          { id: "polity", name: "Polity" },
          { id: "hist", name: "History" },
          { id: "sci", name: "Science basics" },
        ]),
      ];
    case "ssc_cgl":
    default:
      return [
        ...pack("Quant", COMMON_QUANT),
        ...pack("Reasoning", COMMON_REASONING),
        ...pack("English", COMMON_ENGLISH),
        ...pack("GA", COMMON_GA),
      ];
  }
}

export function examById(id) {
  return EXAMS.find((e) => e.id === id) || EXAMS[0];
}
