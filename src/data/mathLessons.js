/**
 * Class 6+ maths lessons: real-life use + formula + how it is derived.
 * Used inside topic workspace for weak maths rebuild.
 */

export const MATH_LESSONS = {
  numbers: {
    classLevel: "Class 6",
    realLife: [
      "Reading bus numbers, phone numbers, cricket scores",
      "Counting money and shop bills",
      "Understanding lakhs/crores in news and salaries",
    ],
    formulas: [
      {
        name: "Place value",
        formula: "Digit × place (1, 10, 100, 1000…)",
        derive:
          "Each step left is ×10. So 4 in 4050 means 4×1000. This is how we build large numbers from digits.",
      },
    ],
    points: [
      "Indian system: ones, tens, hundreds, thousands, lakhs, crores",
      "Ascending = small → big; Descending = big → small",
      "Even divisible by 2; odd not divisible by 2",
    ],
  },
  fractions: {
    classLevel: "Class 6–7",
    realLife: [
      "Sharing a pizza/roti into equal parts",
      "Half litre milk, 3/4 cup tea",
      "Discounts like ‘half price’ = 1/2",
    ],
    formulas: [
      {
        name: "Fraction",
        formula: "a/b = a parts out of b equal parts",
        derive:
          "If a whole is cut into b equal pieces, each piece is 1/b. Taking a pieces gives a/b.",
      },
      {
        name: "Add same denominator",
        formula: "a/c + b/c = (a+b)/c",
        derive:
          "Same size pieces (denominator). Just add how many pieces you have.",
      },
    ],
    points: [
      "Improper fraction > 1 (like 7/4)",
      "Decimal is fraction with denominator 10, 100, 1000…",
      "Compare using common denominator or cross multiply",
    ],
  },
  lcm_hcf: {
    classLevel: "Class 6–7",
    realLife: [
      "LCM: when two buses meet again at the stop",
      "HCF: biggest tile size that fits a floor exactly",
      "Packing boxes into crates without leftover",
    ],
    formulas: [
      {
        name: "Product rule",
        formula: "HCF(a,b) × LCM(a,b) = a × b",
        derive:
          "Prime factors shared go to HCF; all factors needed for both go to LCM. Multiplying HCF×LCM rebuilds a×b.",
      },
    ],
    points: [
      "HCF = greatest number dividing both",
      "LCM = smallest number both divide into",
      "Use prime factorization for clarity",
    ],
  },
  integers: {
    classLevel: "Class 7",
    realLife: [
      "Temperature below 0°C",
      "Bank: credit (+) and debit (−)",
      "Lift floors above/below ground",
    ],
    formulas: [
      {
        name: "Minus a negative",
        formula: "a − (−b) = a + b",
        derive:
          "Removing a debt of b is like gaining b. So minus negative becomes plus.",
      },
    ],
    points: [
      "Number line: left smaller, right bigger",
      "BODMAS/PEMDAS for simplification",
      "Negative × negative = positive",
    ],
  },
  pct: {
    classLevel: "Class 7–8",
    realLife: [
      "Shop discount 20% off",
      "Exam marks 36/50 = 72%",
      "GST, interest rates, election vote share",
    ],
    formulas: [
      {
        name: "Percent of a number",
        formula: "x% of N = (x/100) × N",
        derive:
          "Percent means ‘per hundred’. So x% = x/100. Of N means multiply.",
      },
      {
        name: "Increase by x%",
        formula: "New = N × (1 + x/100)",
        derive:
          "New = original + increase = N + (x/100)N = N(1 + x/100).",
      },
    ],
    points: [
      "Successive % changes: multiply factors, don’t add %",
      "If after +x% result is R, original = R/(1+x/100)",
    ],
  },
  ratio: {
    classLevel: "Class 7–8",
    realLife: [
      "Recipe: 2 cups flour : 1 cup sugar",
      "Map scale 1:100000",
      "Sharing rent between roommates",
    ],
    formulas: [
      {
        name: "Divide in ratio a:b",
        formula: "First share = a/(a+b) × Total",
        derive:
          "Total parts = a+b. Each part = Total/(a+b). First person gets a parts.",
      },
    ],
    points: [
      "A:B = a:b means A=ak, B=bk for some k",
      "To combine A:B and B:C, make B common",
    ],
  },
  avg: {
    classLevel: "Class 7–8",
    realLife: [
      "Average marks in 5 subjects",
      "Average speed on a trip",
      "Batting average in cricket",
    ],
    formulas: [
      {
        name: "Average",
        formula: "Average = Sum / Count",
        derive:
          "If n values add to S, equal share each person would get is S/n. That equal share is the average.",
      },
    ],
    points: [
      "If one value increases by d, average increases by d/n",
      "Same distance two speeds a,b → avg speed 2ab/(a+b)",
    ],
  },
  pl: {
    classLevel: "Class 8 + exam",
    realLife: [
      "Buying & selling phones/clothes",
      "Street vendor margin",
      "Festival discount on MRP",
    ],
    formulas: [
      {
        name: "Profit %",
        formula: "Profit% = (SP − CP)/CP × 100",
        derive:
          "Profit = SP−CP. Percent is always compared to CP (what you invested), so divide by CP and ×100.",
      },
    ],
    points: [
      "SP = CP × (1 + profit%/100)",
      "Discount is usually on MRP, not CP",
    ],
  },
  si_ci: {
    classLevel: "Class 8 + exam",
    realLife: [
      "Bank savings interest",
      "Loan EMI related ideas",
      "Fixed deposit growth",
    ],
    formulas: [
      {
        name: "Simple Interest",
        formula: "SI = PRT/100",
        derive:
          "Interest for 1 year on P at R% is (R/100)P. For T years (simple) multiply by T → PRT/100.",
      },
      {
        name: "Compound Interest amount",
        formula: "A = P(1 + r/100)^t",
        derive:
          "Each year multiply by (1+r/100) again. After t years: P times that factor t times.",
      },
    ],
    points: [
      "CI − SI for 2 years = P(r/100)^2",
      "CI interest is on growing amount; SI is only on principal",
    ],
  },
  time_work: {
    classLevel: "Class 8 + exam",
    realLife: [
      "Two people painting a house together",
      "Filling a tank with taps",
      "Factory workers finishing an order",
    ],
    formulas: [
      {
        name: "One day work",
        formula: "If A finishes in a days → 1 day work = 1/a",
        derive:
          "Whole work = 1. Spread equally over a days → each day does 1/a of the work.",
      },
    ],
    points: [
      "Together: 1/a + 1/b",
      "More people → less days (inverse)",
    ],
  },
  speed: {
    classLevel: "Class 7–8 + exam",
    realLife: [
      "Bike trip time estimation",
      "Train travel planning",
      "Delivery boy routes",
    ],
    formulas: [
      {
        name: "Distance",
        formula: "D = S × T",
        derive:
          "Speed means distance per unit time. So distance covered = rate × time.",
      },
    ],
    points: [
      "km/h to m/s: ×5/18",
      "Same distance speeds a,b → average 2ab/(a+b)",
    ],
  },
  algebra: {
    classLevel: "Class 6–8",
    realLife: [
      "Unknown bill amount",
      "Age puzzles",
      "Mobile recharge offers with unknown x",
    ],
    formulas: [
      {
        name: "Linear solve",
        formula: "ax + b = c → x = (c − b)/a",
        derive:
          "Subtract b from both sides (balance). Then divide both sides by a to isolate x.",
      },
    ],
    points: [
      "(a+b)² = a²+2ab+b²",
      "a²−b² = (a−b)(a+b)",
    ],
  },
  geo: {
    classLevel: "Class 6–8",
    realLife: [
      "Floor tiling area",
      "Fence around a garden (perimeter)",
      "Paint needed for walls",
    ],
    formulas: [
      {
        name: "Rectangle area",
        formula: "Area = L × B",
        derive:
          "Fill rectangle with 1×1 squares: L along length, B along breadth → L×B squares.",
      },
      {
        name: "Rectangle perimeter",
        formula: "P = 2(L + B)",
        derive:
          "Walk around: L + B + L + B = 2(L+B).",
      },
    ],
    points: [
      "Square area = side²",
      "Circle: A=πr² , C=2πr",
    ],
  },
  di: {
    classLevel: "Exam skill",
    realLife: [
      "Reading cricket scoreboards",
      "Understanding budget pie charts in news",
      "Sales graphs in shops/apps",
    ],
    formulas: [
      {
        name: "Percentage share",
        formula: "Share% = (part/total) × 100",
        derive:
          "Part out of total, scaled to 100 — same idea as percent.",
      },
    ],
    points: [
      "Read units and totals first",
      "Calculate only what the question asks",
    ],
  },
};

export function lessonFor(topicId) {
  return MATH_LESSONS[topicId] || null;
}
