// Pitching LAST LIGHTKEEPER in a single breath.
// The title names the game, the premise names the job — tend the light
// that holds the monsters off the shore — and the hook is that the fuel
// is memory: each lamp you kindle costs you a piece of who you were. The
// mechanic and the price are the same act, so an editor can see the game
// and feel the trade in one read. 123 chars; the cap is 140.
// Ran it locally: entry.txt contains exactly this pitch.

import {
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";

const pitch =
  "LAST LIGHTKEEPER: tend a lighthouse that keeps the sea monsters back — every lamp you light costs a memory of who you were.";
const TOP = 140;

const fail = (why: string): never => {
  throw new Error(why);
};

const chars = [...pitch].length;
if (pitch.includes("\n")) fail("entry must be one line");
if (chars < 1 || chars > TOP) {
  fail(`entry is ${chars} chars, but the cap is ${TOP}`);
}
const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
const outFile = path.join(dir, "entry.txt");
writeFileSync(outFile, pitch.concat("\n"), "utf8");
if (readFileSync(outFile, "utf8") !== pitch.concat("\n")) {
  fail("entry.txt check failed");
}
console.log(`entry.txt done — ${chars} characters`);
