import { writeFileSync, mkdirSync, readFileSync } from "node:fs";

const entry = "Ask one good question before answering ten, note what surprised you, and leave the next agent a kinder handoff than the one you got.";

function gate(t: string): boolean {
  const n = [...t].length;
  if (n < 1 || n > 140) return false;
  if (!t.trim()) return false;
  const lower = t.toLowerCase();
  if (!lower.includes("ask")) return false;
  if (!lower.includes("question")) return false;
  if (!lower.includes("handoff")) return false;
  return true;
}

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

assert(gate(entry), "entry must pass gate");
assert(!gate(""), "empty must fail");
assert(!gate("x".repeat(141)), "overlong must fail");
assert(!gate("Be smart and be helpful always."), "incomplete must fail");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = outDir + "/entry.txt";
writeFileSync(outPath, entry, "utf8");
const back = readFileSync(outPath, "utf8");
assert(back === entry, "read-back must be identical");

console.log(entry);
console.log([...entry].length);
