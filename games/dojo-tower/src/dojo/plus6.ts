import type { Question } from "../kit/types";
import { fmtNum, gcd, money, niceRate, pick, ri, type Rng } from "./unit3";

/*
 * Math 6 PLUS layer for Unit 3 (Unit Rates and Percentages). Math 6 Plus is NC's compacted course: all
 * of Math 6 plus part of Math 7. The Math 7 ratio standards that grow straight out of Unit 3 are:
 *   NC.7.RP.1  compute unit rates associated with ratios of fractions (½ mile in ¼ hour)
 *   NC.7.RP.2  recognize and represent proportional relationships: test a table for one constant
 *              ratio, find the constant of proportionality (unit rate) in a table or story, write
 *              y = kx, and read the point (1, r) on its graph
 * (WCPSS's Math 6 Plus "Introducing Proportional Relationships" unit lists NC.7.RP.1 and NC.7.RP.2.)
 * The 7th-grade scale-factor bridge (NC.7.G.1) stays in unit3.ts (skill 18). Percent increase and
 * decrease, markups and simple interest (NC.7.RP.3) are left out until a Plus pacing guide confirms
 * them. Source of truth: docs/math6-unit3.md, section 8b.
 *
 * Every answer is computed here and every wrong choice is a real mistake (the flipped division, the
 * product instead of the quotient, the first y-value, the "adds the same amount" trap). Answers are
 * authored first (answer 0); the games' decks shuffle. This file is identical in Dojo Tower
 * (src/dojo/plus6.ts) and Quest of the Lost Library (src/library/plus6.ts); change both together.
 */

export const PLUS_SKILLS = [
  "Plus: unit rates with fractions",
  "Plus: constant of proportionality",
  "Plus: proportional or not?",
] as const;
export type PlusSkill = (typeof PLUS_SKILLS)[number];

export const PLUS_KINDS = ["fracRate", "fracRecipe", "tableK", "storyEquation", "pointOne", "isProportional", "graphProportional"] as const;
export type PlusKind = (typeof PLUS_KINDS)[number];

const PLUS_META: Record<PlusKind, { skill: PlusSkill; standard: string }> = {
  fracRate: { skill: "Plus: unit rates with fractions", standard: "NC.7.RP.1" },
  fracRecipe: { skill: "Plus: unit rates with fractions", standard: "NC.7.RP.1" },
  tableK: { skill: "Plus: constant of proportionality", standard: "NC.7.RP.2" },
  storyEquation: { skill: "Plus: constant of proportionality", standard: "NC.7.RP.2" },
  pointOne: { skill: "Plus: constant of proportionality", standard: "NC.7.RP.2" },
  isProportional: { skill: "Plus: proportional or not?", standard: "NC.7.RP.2" },
  graphProportional: { skill: "Plus: proportional or not?", standard: "NC.7.RP.2" },
};

export function plusSkillOf(kind: PlusKind): PlusSkill {
  return PLUS_META[kind].skill;
}

let serial = 0;

function q(kind: PlusKind, prompt: string, choices: string[], explanation: string): Question {
  const uniq = [...new Set(choices)];
  if (uniq.length < 4) throw new Error(`${kind}: choices collide: ${choices.join(" | ")}`);
  const c = uniq.slice(0, 4) as [string, string, string, string];
  const out: Question = {
    id: `plus-${kind}-${++serial}`,
    subject: "math",
    grade: "6",
    standard: PLUS_META[kind].standard,
    skill: PLUS_META[kind].skill,
    prompt,
    choices: c,
    answer: 0,
    explanation,
  };
  if (prompt.length <= 100 && c.every((x) => x.length <= 14)) out.quick = true;
  return out;
}

/** A fraction a/b (positive integers) as kids read it: ½, ¾, 1½, 2. */
const fr = (a: number, b: number) => niceRate(a, b);

/** Fractions small enough to read easily. */
const FRACS: [number, number][] = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [1, 6], [5, 6], [3, 2], [5, 4]];

/** Two different fractions whose quotient p/q and its flip are both easy to read, and the product too. */
function fracPair(rng: Rng): { a: [number, number]; b: [number, number] } {
  for (let i = 0; i < 200; i++) {
    const a = pick(rng, FRACS);
    const b = pick(rng, FRACS);
    if (a[0] * b[1] === b[0] * a[1]) continue;
    // a ÷ b = (a0 * b1) / (a1 * b0): keep it a whole number or a simple fraction (denominator up to 4)
    const n = a[0] * b[1];
    const d = a[1] * b[0];
    const g = gcd(n, d);
    if (d / g > 4) continue;
    if (n / d > 12) continue;
    return { a, b };
  }
  return { a: [1, 2], b: [1, 4] };
}

const RATE_STORIES: { who: string; amount: string; per: string; unit: string; rate: string }[] = [
  { who: "walks", amount: "mile", per: "hour", unit: "miles", rate: "miles per hour" },
  { who: "paints", amount: "wall", per: "hour", unit: "walls", rate: "walls per hour" },
  { who: "mows", amount: "acre", per: "hour", unit: "acres", rate: "acres per hour" },
  { who: "swims", amount: "kilometer", per: "hour", unit: "kilometers", rate: "kilometers per hour" },
  { who: "reads", amount: "chapter", per: "hour", unit: "chapters", rate: "chapters per hour" },
];
const NAMES = ["Maya", "Theo", "Priya", "Jonah", "Rosa", "Kenji", "Amara", "Leo", "Zoe", "Omar", "Ivy", "Mateo", "Nia", "Ezra"];

/** NC.7.RP.1: ½ mile in ¼ hour → 2 miles per hour. Mistakes: the flipped division, the product. */
function fracRate(rng: Rng): Question {
  const { a, b } = fracPair(rng);
  const s = pick(rng, RATE_STORIES);
  const name = pick(rng, NAMES);
  const ans = fr(a[0] * b[1], a[1] * b[0]);
  const flip = fr(a[1] * b[0], a[0] * b[1]);
  const prod = fr(a[0] * b[0], a[1] * b[1]);
  const sum = fr(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
  return q(
    "fracRate",
    `${name} ${s.who} ${fr(a[0], a[1])} ${s.amount} in ${fr(b[0], b[1])} ${s.per}${b[0] > b[1] ? "s" : ""}. At this rate, how many ${s.rate}?`,
    [ans, flip, prod, sum, fr(a[0] * b[1] * 2, a[1] * b[0])],
    `Unit rate = ${s.unit} ÷ ${s.per}s = ${fr(a[0], a[1])} ÷ ${fr(b[0], b[1])} = ${ans} ${s.rate}. (Flipping it gives ${s.per}s per ${s.amount} instead.)`,
  );
}

const RECIPES: [string, string][] = [["sugar", "flour"], ["blue paint", "white paint"], ["juice", "water"], ["cocoa", "milk"], ["sand", "cement"]];

/** NC.7.RP.1: ⅔ cup of sugar for every ¾ cup of flour → sugar per cup of flour. */
function fracRecipe(rng: Rng): Question {
  const { a, b } = fracPair(rng);
  const [x, y] = pick(rng, RECIPES);
  const ans = fr(a[0] * b[1], a[1] * b[0]);
  const flip = fr(a[1] * b[0], a[0] * b[1]);
  const prod = fr(a[0] * b[0], a[1] * b[1]);
  const diff = Math.abs(a[0] * b[1] - b[0] * a[1]);
  return q(
    "fracRecipe",
    `A mix uses ${fr(a[0], a[1])} cup of ${x} for every ${fr(b[0], b[1])} cup of ${y}. How many cups of ${x} per 1 cup of ${y}?`,
    [ans, flip, prod, diff ? fr(diff, a[1] * b[1]) : fr(a[0] * b[1] * 3, a[1] * b[0]), fr(a[0] * b[1] * 2, a[1] * b[0])],
    `Cups of ${x} per cup of ${y} = ${fr(a[0], a[1])} ÷ ${fr(b[0], b[1])} = ${ans}. Divide by the amount you want "per 1" of.`,
  );
}

const TABLE_STORIES: { x: string; y: string; money: boolean }[] = [
  { x: "pounds of apples", y: "cost", money: true },
  { x: "tickets", y: "cost", money: true },
  { x: "hours worked", y: "pay", money: true },
  { x: "minutes", y: "pages printed", money: false },
  { x: "cups of flour", y: "cookies", money: false },
  { x: "gallons of gas", y: "miles driven", money: false },
];

/** k in quarters: 1.5, 2.5, 4, 0.75, 12, ... (as hundredths for money). */
function pickK(rng: Rng, money: boolean): number {
  return money ? pick(rng, [125, 150, 175, 250, 300, 350, 450, 600, 75, 1200]) / 100 : pick(rng, [2, 3, 4, 5, 6, 8, 12, 15, 1.5, 2.5, 0.5]);
}

const show = (v: number, isMoney: boolean) => (isMoney ? money(Math.round(v * 100)) : fmtNum(v));

/** NC.7.RP.2b: the constant of proportionality from a table. Mistakes: x per y, the first y, the step in y. */
function tableK(rng: Rng): Question {
  const s = pick(rng, TABLE_STORIES);
  const k = pickK(rng, s.money);
  const xs = [ri(rng, 2, 3), ri(rng, 4, 5), ri(rng, 7, 10)];
  const ys = xs.map((x) => x * k);
  const table = xs.map((x, i) => `${x} → ${show(ys[i], s.money)}`).join(", ");
  const kText = show(k, s.money);
  return q(
    "tableK",
    `A table shows ${s.x} → ${s.y}: ${table}. What is the constant of proportionality (${s.y} per 1)?`,
    [kText, fmtNum(1 / k), show(ys[0], s.money), show(ys[1] - ys[0], s.money), show(k * 10, s.money)],
    `Divide any ${s.y} by its ${s.x}: ${show(ys[0], s.money)} ÷ ${xs[0]} = ${kText}. Every row gives the same answer, so k = ${kText}.`,
  );
}

const EQ_STORIES: { thing: string; total: string; xv: string; yv: string }[] = [
  { thing: "Each movie ticket costs $K.", total: "total cost c", xv: "t", yv: "c" },
  { thing: "A printer prints K pages every minute.", total: "pages p", xv: "m", yv: "p" },
  { thing: "Grapes cost $K per pound.", total: "cost c", xv: "p", yv: "c" },
  { thing: "A car goes K miles on each gallon.", total: "miles d", xv: "g", yv: "d" },
];
const XNAME: Record<string, string> = { t: "tickets", m: "minutes", p: "pounds", g: "gallons" };

/** NC.7.RP.2c: y = kx from a story. Mistakes: x = ky, y = x + k, y = k ÷ x. */
function storyEquation(rng: Rng): Question {
  const s = pick(rng, EQ_STORIES);
  const k = s.thing.includes("$") ? pick(rng, [3, 4, 5, 6, 8, 9, 12]) : pick(rng, [12, 15, 20, 24, 30, 32]);
  const [x, y] = [s.xv, s.yv];
  return q(
    "storyEquation",
    `${s.thing.replace("K", String(k))} Which equation gives the ${s.total} for ${x} ${XNAME[x]}?`,
    [`${y} = ${k}${x}`, `${x} = ${k}${y}`, `${y} = ${x} + ${k}`, `${y} = ${k} ÷ ${x}`],
    `It's proportional: every ${XNAME[x].replace(/s$/, "")} adds ${k}, so ${y} = ${k} × ${x}. The constant of proportionality is ${k}.`,
  );
}

/** NC.7.RP.2d: the point (1, r) on a proportional graph is the unit rate. */
function pointOne(rng: Rng): Question {
  const s = pick(rng, TABLE_STORIES);
  const k = pickK(rng, s.money);
  const kText = show(k, s.money);
  const two = show(2 * k, s.money);
  return q(
    "pointOne",
    `A proportional graph of ${s.y} vs. ${s.x} goes through (1, ${kText}). Which point is also on it?`,
    [`(2, ${two})`, `(2, ${show(k + 1, s.money)})`, `(${kText}, 1)`, `(0, ${kText})`, `(2, ${show(k / 2, s.money)})`],
    `(1, ${kText}) means the unit rate is ${kText}. A proportional graph doubles together: 2 → ${two}. It also passes through (0, 0), not (0, ${kText}).`,
  );
}

/** NC.7.RP.2a: is the table proportional? Half the time it is; otherwise it "adds the same amount" (y = mx + b). */
function isProportional(rng: Rng): Question {
  const k = pick(rng, [2, 3, 4, 5, 6]);
  const yes = rng() < 0.5;
  const b = yes ? 0 : pick(rng, [1, 2, 3, 5]);
  const xs = [1, 2, 3, 4];
  const ys = xs.map((x) => k * x + b);
  const pairs = xs.map((x, i) => `(${x}, ${ys[i]})`).join(", ");
  const right = yes ? `Yes: y ÷ x is always ${k}` : `No: y ÷ x keeps changing`;
  const wrongs = yes
    ? [`No: y ÷ x keeps changing`, `No: it doesn't start at 0`, `Yes: it starts at x = 1`]
    : [`Yes: y ÷ x is always ${k}`, `Yes: y goes up by ${k} each time`, `No: y is bigger than x`];
  return q(
    "isProportional",
    `Is this relationship proportional? x and y: ${pairs}`,
    [right, ...wrongs],
    yes
      ? `${ys[0]} ÷ 1 = ${k}, ${ys[1]} ÷ 2 = ${k}, ${ys[3]} ÷ 4 = ${k}: one constant ratio, so it is proportional (y = ${k}x).`
      : `${ys[0]} ÷ 1 = ${ys[0]} but ${ys[1]} ÷ 2 = ${fmtNum(ys[1] / 2)}. The ratio changes, so it's not proportional, even though y goes up by ${k} each time.`,
  );
}

const GRAPHS: { right: string; wrongs: [string, string, string]; why: string }[] = [
  {
    right: "A straight line through (0, 0)",
    wrongs: ["A straight line through (0, 3)", "A curve through (0, 0)", "Any straight line at all"],
    why: "A proportional relationship graphs as a straight line that goes through the origin (0, 0).",
  },
  {
    right: "It doesn't go through (0, 0)",
    wrongs: ["It is a straight line", "It goes up to the right", "Its points are in a row"],
    why: "A straight line that misses the origin is not proportional: when x is 0, y would have to be 0.",
  },
];

/** NC.7.RP.2a: proportional graphs (straight line through the origin). */
function graphProportional(rng: Rng): Question {
  if (rng() < 0.5) {
    const g = GRAPHS[0];
    return q("graphProportional", "Which graph shows a proportional relationship?", [g.right, ...g.wrongs], g.why);
  }
  const b = pick(rng, [2, 3, 4, 5]);
  const g = GRAPHS[1];
  return q("graphProportional", `A straight line crosses the y-axis at (0, ${b}). Why is it NOT proportional?`, [g.right, ...g.wrongs], g.why);
}

export function generatePlus(kind: PlusKind, rng: Rng = Math.random): Question {
  switch (kind) {
    case "fracRate": return fracRate(rng);
    case "fracRecipe": return fracRecipe(rng);
    case "tableK": return tableK(rng);
    case "storyEquation": return storyEquation(rng);
    case "pointOne": return pointOne(rng);
    case "isProportional": return isProportional(rng);
    case "graphProportional": return graphProportional(rng);
  }
}
