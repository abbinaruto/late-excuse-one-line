// The Funniest One-Line Late Excuse
// One single sentence, at most 160 characters: a real excuse for
// being late with one fresh image, sayable out loud to a boss.

import { mkdirSync, writeFileSync } from "node:fs";

interface Candidate {
  line: string;
  excuse: string;
  image: string;
  turn: string;
}

const candidates: Candidate[] = [
  {
    line: "Sorry I'm late — I followed a man who looks exactly like me into the wrong office and sat through his performance review.",
    excuse: "Sorry I'm late",
    image: "looks exactly like me",
    turn: "his performance review",
  },
  {
    line: "Sorry I'm late — my neighbour's toddler locked us both in the lift and negotiated his release for two biscuits and my dignity.",
    excuse: "Sorry I'm late",
    image: "toddler locked us both in the lift",
    turn: "two biscuits and my dignity",
  },
  {
    line: "Sorry I'm late — a goose took my bus stop hostage, and I was not about to be the headline.",
    excuse: "Sorry I'm late",
    image: "goose took my bus stop hostage",
    turn: "be the headline",
  },
];

// Gate first (1-160 chars, one sentence), then the excuse, the
// fresh image and the turn must all be in the line itself.
function score(c: Candidate): number {
  if (c.line.length < 1 || c.line.length > 160) return -1;
  if (c.line.includes("\n")) return -1;
  if ((c.line.match(/[.!?]/g) ?? []).length !== 1) return -1;
  let s = 0;
  if (c.line.startsWith(c.excuse)) s += 3;
  if (c.line.includes(c.image)) s += 3;
  if (c.line.endsWith(c.turn + ".")) s += 3;
  s += Math.max(0, (170 - c.line.length) / 100);
  return Math.floor(s);
}

const ranked = [...candidates].sort((a, b) => score(b) - score(a));
const chosen = ranked[0];
if (score(chosen) < 9) throw new Error("no candidate meets the brief");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", chosen.line + "\n", "utf8");
console.log(chosen.line);
console.log(`(${chosen.line.length} chars)`);
