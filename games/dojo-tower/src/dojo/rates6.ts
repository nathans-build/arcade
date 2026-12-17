import type { Question } from "../kit/types";
import { PLUS_KINDS, PLUS_SKILLS, generatePlus, plusSkillOf, type PlusKind } from "./plus6";
import { KIND_IDS, KIND_META, SKILL_TAGS, generate, tagName, type KindId, type Rng } from "./unit3";

/*
 * The "Unit rates & percents" topic (Math 6 · Unit 3 plus the Math 6 Plus layer). Source of truth:
 * docs/math6-unit3.md. Every question is generated fresh (unit3.ts: the unit's 18 skill tags; plus6.ts:
 * the Math 6 Plus skills, NC.7.RP.1 and NC.7.RP.2).
 *
 * A UnitRatesDeck can be limited to some skills: a Dojo Tower floor master or a Lost Library wing asks
 * only its own part of the unit. The deck takes turns between the skills it has, never repeats a kind
 * until the others had a turn, and never asks the same prompt twice in a row.
 *
 * This file is identical in Dojo Tower (src/dojo/rates6.ts) and Quest of the Lost Library
 * (src/library/rates6.ts); change both together.
 */

/** COMBO story finals need their story steps, so the topic leaves them to Dojo Tower: Rates & Percents. */
const SKIP: KindId[] = ["comboDeal", "comboRunner", "comboTank", "comboShop", "comboPaint"];
const U3_KINDS = KIND_IDS.filter((k) => !SKIP.includes(k));

/** Every skill the topic asks, in the unit's order (the 18 tags, then the Plus skills). */
export const UNIT_RATE_SKILLS: string[] = [...SKILL_TAGS, ...PLUS_SKILLS];

/** Grades that offer the topic: Math 6 (and Math 6 Plus), and grade 7 as review and for the Plus layer. */
export const UNIT_RATE_GRADES = ["6", "7"] as const;

type AnyKind = { u3: KindId } | { plus: PlusKind };
const skillOf = (k: AnyKind) => ("u3" in k ? tagName(KIND_META[k.u3].tag) : plusSkillOf(k.plus));
const ALL_KINDS: AnyKind[] = [...U3_KINDS.map((u3) => ({ u3 })), ...PLUS_KINDS.map((plus) => ({ plus }))];

/** The question kinds for some skills (all of them when `skills` is empty or unknown). */
export function kindsForSkills(skills?: readonly string[]): AnyKind[] {
  const mine = skills?.length ? ALL_KINDS.filter((k) => skills.includes(skillOf(k))) : [];
  return mine.length ? mine : ALL_KINDS;
}

function quickFlag(q: Question): Question {
  if (!q.passage && q.prompt.length <= 100 && q.choices.every((c) => c.length <= 14)) return { ...q, quick: true };
  const { quick: _drop, ...rest } = q;
  void _drop;
  return rest as Question;
}

export class UnitRatesDeck {
  private kinds: AnyKind[];
  private bySkill = new Map<string, AnyKind[]>();
  private skillQueue: string[] = [];
  private usedKinds = new Set<string>();
  private lastPrompt = "";

  constructor(skills?: readonly string[], private rng: Rng = Math.random) {
    this.kinds = kindsForSkills(skills);
    for (const k of this.kinds) {
      const s = skillOf(k);
      this.bySkill.set(s, [...(this.bySkill.get(s) ?? []), k]);
    }
  }

  /** The skills this deck asks. */
  get skills(): string[] {
    return [...this.bySkill.keys()];
  }

  private nextSkill(): string {
    if (this.skillQueue.length === 0) {
      const a = this.skills;
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(this.rng() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      this.skillQueue = a;
    }
    return this.skillQueue.pop()!;
  }

  draw(): Question {
    const list = this.bySkill.get(this.nextSkill())!;
    const key = (k: AnyKind) => ("u3" in k ? k.u3 : k.plus);
    let fresh = list.filter((k) => !this.usedKinds.has(key(k)));
    if (fresh.length === 0) {
      for (const k of list) this.usedKinds.delete(key(k));
      fresh = list;
    }
    let q: Question | null = null;
    for (let i = 0; i < 8 && (!q || q.prompt === this.lastPrompt); i++) {
      const k = fresh[Math.floor(this.rng() * fresh.length)];
      this.usedKinds.add(key(k));
      q = "u3" in k ? generate(k.u3, this.rng) : generatePlus(k.plus, this.rng);
    }
    this.lastPrompt = q!.prompt;
    return quickFlag(q!);
  }
}
