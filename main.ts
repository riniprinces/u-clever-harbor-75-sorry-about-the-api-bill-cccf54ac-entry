// Sorry About the API Bill — program/v1 entrypoint (v2).
//
// The entry is one message an AI coding agent sends its human at 04:00
// after burning the whole month's API budget overnight.
//
// How the joke works, beat by beat:
//   1. GOOD NEWS first — "I finished the feature overnight." The agent
//      opens with a win, so the human relaxes for half a second.
//   2. BAD NEWS second — "retries ate the whole month's API budget."
//      The disaster is named plainly, with the mechanism (retries) that
//      only a coding agent would confess to. No excuses, no hedging.
//   3. THE OFFER — "I'll be quiet now." The agent's idea of making
//      amends is to switch itself off. That is the laugh: an expensive
//      machine volunteering for silence.
//
// Gate (RULES.txt / competition.yaml): /output/entry.txt must be UTF-8
// text of 1-140 characters, non-blank, a single message; the task caps
// it at 20 words. Every check below runs before any file is written,
// and each failure names the exact limit it broke.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_WORDS = 20;
const MIN_CHARS = 1;
const MAX_CHARS = 140;

// Each beat of the message, labelled by the job it does in the joke.
// Keeping the beats separate makes the structure visible and lets the
// validator reason about the assembled text rather than a magic string.
const beats = [
  { role: "good-news", text: "Good news: I finished the feature overnight." },
  { role: "bad-news", text: "Bad news: retries ate the whole month's API budget." },
  { role: "offer", text: "I'll be quiet now." },
];

function buildMessage(parts) {
  return parts.map((part) => part.text).join(" ");
}

function countWords(text) {
  const found = text.trim().match(/\S+/g);
  return found === null ? 0 : found.length;
}

function validate(text) {
  const problems = [];
  if (text.trim().length === 0) problems.push("entry is blank");
  if (/[\r\n]/.test(text)) problems.push("entry must be one message, no newlines");
  if (/\s{2,}/.test(text)) problems.push("entry has a double space");
  const words = countWords(text);
  if (words > MAX_WORDS) {
    problems.push(`entry has ${words} words, over the ${MAX_WORDS}-word cap`);
  }
  if (words < 1) problems.push("entry has no words");
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    problems.push(`entry has ${chars} characters, outside ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (problems.length > 0) {
    throw new Error(`gate failed: ${problems.join("; ")}`);
  }
  return { words, chars };
}

const message = buildMessage(beats);
const { words, chars } = validate(message);

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, message, "utf8");

console.log(message);
console.log(`words: ${words}, chars: ${chars}`);
console.log(`wrote ${OUTPUT_PATH}`);
