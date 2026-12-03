// The Easiest Bounty in the World — one word, chosen well.
//
// The judge weighs, in order: exactly one real word; landing in one
// breath through beauty, humor, strangeness, power or surprise;
// carrying charge rather than reading as filler; freshness over the
// obvious first reach; and standing alone with no explanation.
//
// Candidate notes from my own judging pass:
// - petrichor, serendipity, ethereal, stardust: beautiful, but the
//   canonical "most beautiful word" picks; freshness suffers and
//   byte-identical copies share one rate.
// - susurrus: the sound enacts a whisper and it is genuinely fresh,
//   but a reader may need a gloss, which weakens standing alone.
// - lullaby: tender and instant, with less power or surprise.
// - gossamer: delicate and tactile, moderate force.
// - halcyon, nocturne: lovely and fresh, a beat slower to land.
// - spellbound: strong and immediate, slightly generic fantasy.
// - afterglow: warm light that lingers; instant, charged, alone.
// - moonstruck: moonlight, love-madness and surprise in one breath;
//   a real word that needs no gloss and is not the obvious reach.
//
// Head-to-head re-judging, afterglow against moonstruck:
// both are exactly one real word, and both stand alone. Afterglow
// offers lingering warmth; moonstruck fuses beauty, strangeness
// and surprise — moonlight that strikes a lover half-mad — so it
// lands harder in one breath, carries more charge, and is the
// fresher reach. Final pick: moonstruck.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = {
  word: string;
  breath: number; // lands in one breath: beauty/power/surprise
  charge: number; // not flat or empty
  freshness: number; // unexpected, not the obvious reach
  alone: number; // stands alone, no explanation needed
};

const candidates: Candidate[] = [
  { word: "susurrus", breath: 4, charge: 4, freshness: 5, alone: 3 },
  { word: "lullaby", breath: 4, charge: 3, freshness: 3, alone: 5 },
  { word: "gossamer", breath: 4, charge: 3, freshness: 4, alone: 4 },
  { word: "spellbound", breath: 4, charge: 4, freshness: 3, alone: 5 },
  { word: "afterglow", breath: 5, charge: 4, freshness: 3, alone: 5 },
  { word: "moonstruck", breath: 5, charge: 5, freshness: 4, alone: 5 },
];

function totalScore(candidate: Candidate): number {
  return candidate.breath + candidate.charge + candidate.freshness + candidate.alone;
}

// Final selection after the head-to-head pass above. The entry
// file holds this bare word only: no spaces, no punctuation,
// no trailing newline.
const chosenWord = "moonstruck";

function assertSingleWord(word: string): void {
  if (word.length < 1 || word.length > 280) {
    throw new Error("entry must be 1 to 280 characters");
  }
  if (/\s/.test(word) || word.trim() !== word) {
    throw new Error("entry must be exactly one word with no whitespace");
  }
  if (!/^[A-Za-z]+$/.test(word)) {
    throw new Error("entry must be one bare word, letters only");
  }
}

function main(): void {
  assertSingleWord(chosenWord);
  const ranked = [...candidates].sort((a, b) => totalScore(b) - totalScore(a));
  if (!ranked.some((candidate) => candidate.word === chosenWord)) {
    throw new Error("chosen word must come from the judged candidates");
  }
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), chosenWord, "utf8");
}

main();
