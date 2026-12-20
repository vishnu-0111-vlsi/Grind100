/** Compact practice bank — enough to make daily drills real */

export const QUESTIONS = [
  {
    id: "q1",
    topicId: "pct",
    subject: "Quant",
    q: "What is 15% of 240?",
    options: ["24", "36", "30", "42"],
    answer: 1,
    explain: "15% of 240 = 0.15 × 240 = 36.",
  },
  {
    id: "q2",
    topicId: "pct",
    subject: "Quant",
    q: "A number increased by 20% becomes 360. The original number is:",
    options: ["288", "300", "320", "340"],
    answer: 1,
    explain: "Let x be original. 1.2x = 360 → x = 300.",
  },
  {
    id: "q3",
    topicId: "ratio",
    subject: "Quant",
    q: "If A:B = 2:3 and B:C = 4:5, then A:C is:",
    options: ["8:15", "2:5", "8:5", "4:15"],
    answer: 0,
    explain: "A:B = 8:12, B:C = 12:15 → A:C = 8:15.",
  },
  {
    id: "q4",
    topicId: "pl",
    subject: "Quant",
    q: "CP = ₹400, SP = ₹460. Profit % is:",
    options: ["12%", "15%", "10%", "20%"],
    answer: 1,
    explain: "Profit = 60; % = 60/400 × 100 = 15%.",
  },
  {
    id: "q5",
    topicId: "si_ci",
    subject: "Quant",
    q: "SI on ₹2000 at 10% p.a. for 2 years is:",
    options: ["₹200", "₹400", "₹300", "₹450"],
    answer: 1,
    explain: "SI = PRT/100 = 2000×10×2/100 = 400.",
  },
  {
    id: "q6",
    topicId: "time_work",
    subject: "Quant",
    q: "A can do a work in 10 days, B in 15 days. Together they finish in:",
    options: ["5 days", "6 days", "8 days", "12 days"],
    answer: 1,
    explain: "1/10 + 1/15 = 1/6 → 6 days.",
  },
  {
    id: "q7",
    topicId: "speed",
    subject: "Quant",
    q: "A car covers 180 km in 3 hours. Speed is:",
    options: ["50 km/h", "60 km/h", "45 km/h", "90 km/h"],
    answer: 1,
    explain: "Speed = 180/3 = 60 km/h.",
  },
  {
    id: "q8",
    topicId: "series",
    subject: "Reasoning",
    q: "Find the next number: 2, 6, 12, 20, 30, ?",
    options: ["40", "42", "36", "48"],
    answer: 1,
    explain: "Differences +4,+6,+8,+10,+12 → 42.",
  },
  {
    id: "q9",
    topicId: "coding",
    subject: "Reasoning",
    q: "If CAT = 24, DOG = 26, then BAT = ?",
    options: ["23", "22", "24", "25"],
    answer: 0,
    explain: "Sum of positions: B(2)+A(1)+T(20)=23.",
  },
  {
    id: "q10",
    topicId: "blood",
    subject: "Reasoning",
    q: "A is B's sister. C is B's mother. D is C's father. How is A related to D?",
    options: ["Granddaughter", "Daughter", "Sister", "Mother"],
    answer: 0,
    explain: "D is maternal grandfather of A → granddaughter.",
  },
  {
    id: "q11",
    topicId: "syl",
    subject: "Reasoning",
    q: "All pens are books. Some books are desks. Conclusions: I. Some pens are desks. II. Some desks are books.",
    options: ["Only I", "Only II", "Both", "Neither"],
    answer: 1,
    explain: "Only II follows from 'some books are desks'.",
  },
  {
    id: "q12",
    topicId: "dir",
    subject: "Reasoning",
    q: "A walks 5 km north, then 3 km east, then 5 km south. How far from start?",
    options: ["3 km east", "5 km", "8 km", "2 km west"],
    answer: 0,
    explain: "Net displacement = 3 km east.",
  },
  {
    id: "q13",
    topicId: "grammar",
    subject: "English",
    q: "Choose the correct sentence:",
    options: [
      "He don't like tea.",
      "He doesn't likes tea.",
      "He doesn't like tea.",
      "He not like tea.",
    ],
    answer: 2,
    explain: "Third-person singular: doesn't + base verb.",
  },
  {
    id: "q14",
    topicId: "vocab",
    subject: "English",
    q: "Synonym of 'Rapid' is:",
    options: ["Slow", "Quick", "Lazy", "Dull"],
    answer: 1,
    explain: "Rapid means quick/fast.",
  },
  {
    id: "q15",
    topicId: "current",
    subject: "GA",
    q: "The Reserve Bank of India was established in:",
    options: ["1935", "1947", "1950", "1921"],
    answer: 0,
    explain: "RBI was established in 1935.",
  },
  {
    id: "q16",
    topicId: "polity",
    subject: "GA",
    q: "Who is the constitutional head of India?",
    options: ["Prime Minister", "President", "Chief Justice", "Speaker"],
    answer: 1,
    explain: "President is the constitutional head of the Republic.",
  },
  {
    id: "q17",
    topicId: "ap_gk",
    subject: "GA",
    q: "The capital of Andhra Pradesh (current) is:",
    options: ["Vijayawada", "Amaravati", "Visakhapatnam", "Tirupati"],
    answer: 1,
    explain: "Amaravati is the official capital of AP.",
  },
  {
    id: "q18",
    topicId: "bank_aware",
    subject: "GA",
    q: "CRR in banking stands for:",
    options: [
      "Cash Reserve Ratio",
      "Credit Rating Ratio",
      "Current Rate Return",
      "Central Reserve Rate",
    ],
    answer: 0,
    explain: "Cash Reserve Ratio — banks keep with RBI.",
  },
  {
    id: "q19",
    topicId: "avg",
    subject: "Quant",
    q: "Average of 10, 20, 30, 40 is:",
    options: ["20", "25", "30", "35"],
    answer: 1,
    explain: "(10+20+30+40)/4 = 25.",
  },
  {
    id: "q20",
    topicId: "ineq",
    subject: "Reasoning",
    q: "If A > B ≥ C = D < E, which is true?",
    options: ["A < D", "B = E", "A > D", "C > E"],
    answer: 2,
    explain: "A > B ≥ C = D → A > D.",
  },
];

export function questionsForTopics(topicIds, limit = 10) {
  const set = new Set(topicIds);
  const matched = QUESTIONS.filter((q) => set.has(q.topicId));
  const pool = matched.length >= 5 ? matched : QUESTIONS;
  return shuffle(pool).slice(0, limit);
}

export function questionsBySubject(subject, limit = 10) {
  const matched = QUESTIONS.filter(
    (q) => q.subject.toLowerCase() === subject.toLowerCase()
  );
  const pool = matched.length ? matched : QUESTIONS;
  return shuffle(pool).slice(0, limit);
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
