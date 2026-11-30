import {
  QuestionDeck,
  bankFor,
  deal,
  markAdaptive,
  mathGradeFor,
  mathQuestion,
  type DealtQuestion,
  type Grade,
  type Question,
  type Subject,
} from "@/kit";
import { FocusCatalog, FocusDeck, validateFocus, type FocusChoice, type FocusTopicId } from "./focus";

/*
 * Where Question Door and guardian questions come from:
 *   MIXED (default)  each wing's own subject: Math Wing math (generated, adaptive), Science Wing
 *                    science, Story Wing ELA, History & Maps Wing social studies (kit banks, no
 *                    passages); the Reading Room cycles through all four.
 *   one subject      every door and guardian asks that subject, or one topic of it (focus.ts).
 *   area topic       (MIXED) an area with `topic` (The Wave Lab: "waves") asks that topic, leaning on the
 *                    area's `skills` when the grade has at least SKILL_MIN of them; at a grade that
 *                    doesn't offer the topic, the area asks its subject (or all four) as usual.
 */

/** An area that may ask one topic (quest.ts AreaDef). */
export interface AreaAsk {
  topic?: FocusTopicId;
  skills?: string[];
}

/** A wing's skill pool is used when it has at least this many questions (else the whole topic). */
export const SKILL_MIN = 6;

/** A shuffled pool with no repeats until it is used up (and never the same question twice in a row). */
class Shuffled {
  private queue: Question[] = [];
  private last = "";
  constructor(readonly pool: Question[]) {}
  draw(): Question {
    if (this.queue.length === 0) {
      const a = [...this.pool];
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      if (a.length > 1 && a[a.length - 1].prompt === this.last) [a[0], a[a.length - 1]] = [a[a.length - 1], a[0]];
      this.queue = a;
    }
    const q = this.queue.pop()!;
    this.last = q.prompt;
    return q;
  }
}

/** The questions an area asks for its topic at a grade (null: the grade doesn't offer the topic). */
export function areaPool(catalog: FocusCatalog, grade: Grade, ask: AreaAsk): Question[] | null {
  if (!ask.topic || !catalog.isAvailable(grade, ask.topic)) return null;
  const pool = catalog.writtenPool(grade, ask.topic);
  if (!ask.skills?.length) return pool;
  const mine = pool.filter((q) => ask.skills!.includes(q.skill));
  return mine.length >= SKILL_MIN ? mine : pool;
}

/** Which focus topics each grade offers, built from the kit's written banks. */
export const focusCatalog = new FocusCatalog(bankFor);

export const FINAL_ORDER: Subject[] = ["math", "science", "ela", "social"];

export class LibraryDecks {
  private focus: FocusDeck | null = null;
  private written: Partial<Record<Subject, QuestionDeck>> = {};
  private finalTurn = Math.floor(Math.random() * 4);
  private areaDecks = new Map<string, Shuffled | null>();

  constructor(private grade: Grade, private gameId: string, choice: FocusChoice = { subject: "mixed" }) {
    const c = validateFocus(choice, grade, focusCatalog);
    if (c.subject !== "mixed") this.focus = new FocusDeck(focusCatalog, grade, c.subject, c.topic);
  }

  /**
   * A question for a wing whose subject is `subject` (null: the Reading Room, any subject). `ask` is
   * the area: in MIXED, an area with a topic asks that topic (see the notes above).
   */
  draw(subject: Subject | null, ask?: AreaAsk): DealtQuestion {
    if (this.focus) {
      const q = this.focus.draw(false);
      if (q.subject === "math") markAdaptive(q, this.grade);
      return deal(q);
    }
    if (ask?.topic) {
      const key = `${ask.topic}|${(ask.skills ?? []).join(",")}`;
      if (!this.areaDecks.has(key)) {
        const pool = areaPool(focusCatalog, this.grade, ask);
        this.areaDecks.set(key, pool && pool.length ? new Shuffled(pool) : null);
      }
      const deck = this.areaDecks.get(key);
      if (deck) return deal(deck.draw());
    }
    const s = subject ?? FINAL_ORDER[this.finalTurn++ % FINAL_ORDER.length];
    if (s === "math") {
      const q = mathQuestion(mathGradeFor(this.grade));
      markAdaptive(q, this.grade);
      return deal(q);
    }
    const deck = (this.written[s] ??= new QuestionDeck(this.grade, s, { gameId: this.gameId }));
    let q = deck.draw();
    for (let i = 0; i < 16 && q.passage; i++) q = deck.draw();
    return q;
  }
}
