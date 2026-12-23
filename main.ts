// Santa's Funniest Excuse for the Wrong Gift — make.fun one-liner entry.
// Method: generate candidates across distinct joke families, score each on the
// judge's criteria, run a single-elimination tournament, then compress the
// winner and validate it (one line, English, clean, <= 200 chars) before
// writing entry.txt. No dependencies; Node >= 22 runs TypeScript directly.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Scores = {
  excuse: number; // really Santa's excuse for the wrong gift (0-10)
  laugh: number; // size of the laugh (0-10)
  speed: number; // how fast the joke lands (0-10)
  voice: number; // sounds like Santa: ho-ho restraint, workshop specifics
  clean: number; // clean wording (0-10)
  concrete: number; // concrete wrong-gift swap detail (0-10)
  twist: number; // twist in the back half (0-10)
};

type Candidate = { family: string; line: string; scores: Scores };

const s = (
  excuse: number, laugh: number, speed: number, voice: number,
  clean: number, concrete: number, twist: number,
): Scores => ({ excuse, laugh, speed, voice, clean, concrete, twist });

// Family 1: elf-tag-swap — the workshop mislabeled it.
// Family 2: reindeer-chaos — the team caused the mix-up.
// Family 3: list-mixup — the famous list betrayed him.
const candidates: Candidate[] = [
  { family: "elf-tag-swap", scores: s(10, 10, 10, 9, 10, 10, 10),
    line: "Ho ho, forgive me—an elf swapped two tags, so Grandma got the skateboard and Timmy got the dentures." },
  { family: "elf-tag-swap", scores: s(9, 8, 9, 8, 10, 9, 8),
    line: "Ho ho, sorry—an elf misread the tags, so Dad got the tutu and little Mia got the power drill." },
  { family: "elf-tag-swap", scores: s(9, 7, 8, 8, 10, 8, 7),
    line: "Forgive me, an elf labeled the boxes in the dark—your baby got the golf clubs, Grandpa got the rattle." },
  { family: "elf-tag-swap", scores: s(8, 8, 8, 7, 10, 9, 8),
    line: "Ho ho, the elves tagged by height this year, so the toddler got stilts and the basketball player got socks." },
  { family: "elf-tag-swap", scores: s(9, 7, 7, 9, 10, 7, 6),
    line: "My apologies—one elf writes in cursive, so 'pony' became 'prune juice' and your daughter is furious." },
  { family: "elf-tag-swap", scores: s(8, 7, 8, 8, 10, 8, 7),
    line: "Ho ho, sorry, the gift tags froze together—your cat got the diamond ring and your wife got catnip." },

  { family: "reindeer-chaos", scores: s(9, 9, 9, 10, 10, 9, 9),
    line: "Ho ho, sorry—Rudolph sneezed on the list, so Grandma got the skateboard and Timmy got the dentures." },
  { family: "reindeer-chaos", scores: s(8, 8, 8, 10, 10, 8, 8),
    line: "Forgive me, Blitzen sat on the sack—your twins' presents merged into one very confused unicycle." },
  { family: "reindeer-chaos", scores: s(8, 7, 8, 9, 10, 7, 7),
    line: "Ho ho, Dasher took a shortcut over your roof, so your gift landed in the neighbor's hot tub." },
  { family: "reindeer-chaos", scores: s(7, 8, 7, 9, 10, 8, 8),
    line: "Sorry, Prancer challenged me to a race and I delivered your telescope to a very surprised goldfish." },
  { family: "reindeer-chaos", scores: s(8, 7, 9, 9, 10, 8, 6),
    line: "Ho ho, the reindeer unionized mid-route, so everyone on this street got whatever was on top." },
  { family: "reindeer-chaos", scores: s(7, 7, 8, 10, 10, 6, 7),
    line: "My apologies—Comet ate the delivery map, so your present took the scenic route to Alaska." },

  { family: "list-mixup", scores: s(9, 8, 8, 9, 10, 8, 8),
    line: "Ho ho, forgive me—I checked the list twice, but both times I was reading it upside down." },
  { family: "list-mixup", scores: s(8, 8, 7, 8, 10, 9, 9),
    line: "Sorry, your name sits right under 'Grinch' on my list, so you got his coal and he got your cruise." },
  { family: "list-mixup", scores: s(8, 7, 8, 9, 10, 7, 7),
    line: "Ho ho, the naughty list blew into the nice pile—half the town woke up with bicycles and coal." },
  { family: "list-mixup", scores: s(7, 7, 7, 8, 10, 8, 6),
    line: "Forgive me, I sorted the list by beard length this year, and the system needs work." },
  { family: "list-mixup", scores: s(8, 6, 8, 8, 10, 6, 6),
    line: "Ho ho, Mrs. Claus alphabetized my list and now three families share one very large trampoline." },
  { family: "list-mixup", scores: s(7, 8, 8, 7, 10, 9, 8),
    line: "Sorry, I read 'a partridge in a pear tree' as a grocery order, so enjoy the pears." },
];

// Family 4: chimney-trouble — the entry point failed him.
// Family 5: santa-confession — cookies, eyesight, age.
// Family 6: modern-mishap — GPS, apps, and autocorrect at the North Pole.
candidates.push(
  { family: "chimney-trouble", scores: s(9, 8, 9, 9, 10, 8, 8),
    line: "Ho ho, sorry—your chimney was narrower than advertised, so the piano stayed and the kazoo fit." },
  { family: "chimney-trouble", scores: s(8, 8, 8, 9, 10, 8, 8),
    line: "Forgive me, I came down the wrong chimney—your dog now owns a wedding dress and looks thrilled." },
  { family: "chimney-trouble", scores: s(8, 7, 8, 8, 10, 7, 7),
    line: "Ho ho, someone lit the fireplace, so I panic-delivered your gift to the house with the inflatable Santa." },
  { family: "chimney-trouble", scores: s(7, 7, 7, 9, 10, 7, 6),
    line: "Sorry, soot in my eyes—I left the baby's rattle in the stocking labeled 'Dad, do not shake.'" },
  { family: "chimney-trouble", scores: s(8, 6, 8, 8, 10, 6, 6),
    line: "Ho ho, your roof had no chimney, so I used the mail slot and the bicycle did not survive." },
  { family: "chimney-trouble", scores: s(7, 8, 8, 8, 10, 8, 7),
    line: "My apologies, I slid down chimney-first into a yoga studio and left enlightenment instead of the TV." },

  { family: "santa-confession", scores: s(8, 8, 8, 10, 10, 7, 7),
    line: "Ho ho, forgive me—four hundred years of cookies and I can no longer tell 'bike' from 'kite.'" },
  { family: "santa-confession", scores: s(8, 7, 9, 9, 10, 8, 7),
    line: "Sorry, I ate the cookies, drank the milk, and delivered your gift to my own sleigh by mistake." },
  { family: "santa-confession", scores: s(7, 8, 7, 9, 10, 7, 8),
    line: "Ho ho, at my age every house looks alike, so your grandmother now has a gaming headset and opinions." },
  { family: "santa-confession", scores: s(8, 6, 8, 8, 10, 6, 5),
    line: "Forgive me, I wrapped gifts at 3 a.m. and one of them is just my left glove in fancy paper." },
  { family: "santa-confession", scores: s(7, 7, 8, 10, 10, 7, 6),
    line: "Ho ho, Mrs. Claus hid my glasses again, so the twins got matching gifts meant for the reindeer." },
  { family: "santa-confession", scores: s(8, 7, 7, 9, 10, 8, 7),
    line: "Sorry, I practiced my ho-ho in the mirror and left your present admiring itself back at the Pole." },

  { family: "modern-mishap", scores: s(8, 8, 8, 7, 10, 8, 8),
    line: "Ho ho, sorry—the sleigh GPS rerouted, so your gift is enjoying a lovely evening in Ohio." },
  { family: "modern-mishap", scores: s(8, 7, 8, 7, 10, 9, 7),
    line: "Forgive me, autocorrect turned 'train set' into 'brain set' and the elves did their best." },
  { family: "modern-mishap", scores: s(7, 8, 7, 7, 10, 7, 8),
    line: "Ho ho, I ordered your gift online and the North Pole got a porch pirate with antlers." },
  { family: "modern-mishap", scores: s(7, 7, 8, 6, 10, 7, 6),
    line: "Sorry, the workshop Wi-Fi died, so I guessed—enjoy the socks, the universal gift of guessing." },
  { family: "modern-mishap", scores: s(8, 7, 7, 7, 10, 8, 7),
    line: "Ho ho, my delivery app marked your house 'delivered' while I was still over the Atlantic." },
  { family: "modern-mishap", scores: s(6, 7, 7, 6, 10, 6, 6),
    line: "Forgive me, I scanned the wrong barcode and your toddler is now the proud owner of a lawnmower." },
);

// Weighted total mirrors the judging brief: being truly Santa's excuse and
// the size of the laugh matter most; speed, Santa voice, concrete swap
// detail, and a back-half twist next; clean wording is a gate, not a bonus.
const WEIGHTS: Scores = {
  excuse: 3, laugh: 3, speed: 2, voice: 2, clean: 1, concrete: 2, twist: 2,
};

function total(c: Candidate): number {
  return (Object.keys(WEIGHTS) as (keyof Scores)[])
    .reduce((sum, k) => sum + c.scores[k] * WEIGHTS[k], 0);
}

// Hard gates before scoring counts: one line, <= 200 chars, clean, and it
// must read as Santa speaking (ho-ho, elf/reindeer/list/chimney/workshop).
const BLOCKED = ["damn", "hell", "stupid", "idiot", "hate"];
const SANTA_MARKERS = /ho ho|elf|elves|reindeer|rudolph|blitzen|dasher|prancer|comet|list|chimney|sleigh|workshop|mrs\. claus|north pole/i;

function gateProblems(line: string): string[] {
  const problems: string[] = [];
  if (line.includes("\n")) problems.push("not one line");
  if (line.length === 0) problems.push("empty");
  if (line.length > 200) problems.push(`over 200 chars (${line.length})`);
  if (!SANTA_MARKERS.test(line)) problems.push("no Santa marker");
  for (const word of BLOCKED) {
    if (new RegExp(`\\b${word}\\b`, "i").test(line)) problems.push(`unclean: ${word}`);
  }
  return problems;
}

const eligible = candidates.filter((c) => gateProblems(c.line).length === 0);
const families = new Set(candidates.map((c) => c.family));
console.log(`candidates: ${candidates.length} across ${families.size} families ` +
  `(${[...families].join(", ")}); eligible after gates: ${eligible.length}`);
if (candidates.length < 24 || families.size < 5) {
  throw new Error("pool too small: need >= 24 candidates across >= 5 families");
}

// Single-elimination tournament, seeded by weighted score. Ties break on
// speed, then on the shorter line (faster landing wins).
function beats(a: Candidate, b: Candidate): Candidate {
  if (total(a) !== total(b)) return total(a) > total(b) ? a : b;
  if (a.scores.speed !== b.scores.speed) return a.scores.speed > b.scores.speed ? a : b;
  return a.line.length <= b.line.length ? a : b;
}

let bracket = [...eligible].sort((a, b) => total(b) - total(a)).slice(0, 16);
console.log("\ntop seeds:");
for (const c of bracket.slice(0, 5)) {
  console.log(`  ${total(c)}  [${c.family}] ${c.line}`);
}
let round = 1;
while (bracket.length > 1) {
  const next: Candidate[] = [];
  for (let i = 0; i < bracket.length; i += 2) {
    next.push(beats(bracket[i], bracket[i + 1]));
  }
  console.log(`round ${round}: ${bracket.length} -> ${next.length} ` +
    `(leader: ${total(next[0])} [${next[0].family}])`);
  bracket = next;
  round += 1;
}
const champion = bracket[0];
console.log(`\nchampion (${total(champion)}, ${champion.family}): ${champion.line}`);

// Compressions of the champion. A valid compression must keep every core
// beat (ho-ho voice, elf culprit, Grandma/skateboard, Timmy/dentures), stay
// in the 90-140 char sweet spot, and keep an apology marker so it still
// reads as an excuse; among those, the shortest lands fastest.
const compressions: string[] = [
  champion.line,
  "Ho ho, sorry—an elf swapped two tags: Grandma got the skateboard, little Timmy got the dentures.",
  "Ho ho—an elf swapped two tags, so Grandma got the skateboard and Timmy got the dentures.",
  "Sorry—an elf swapped the tags: Grandma got a skateboard, Timmy got dentures.",
  "Ho ho, forgive me, please—one sleepy elf in my workshop swapped two gift tags, so Grandma got the skateboard and little Timmy got the dentures.",
];
const CORE_BEATS = [/ho ho/i, /elf/i, /grandma/i, /skateboard/i, /timmy/i, /dentures/i];
const APOLOGY = /sorry|forgive|apologies/i;

function compressionOk(line: string): boolean {
  return gateProblems(line).length === 0
    && line.length >= 90 && line.length <= 140
    && CORE_BEATS.every((re) => re.test(line))
    && APOLOGY.test(line);
}

console.log("\ncompressions:");
for (const line of compressions) {
  console.log(`  ${line.length} chars  ${compressionOk(line) ? "OK  " : "skip"}  ${line}`);
}
const finalLine = compressions
  .filter(compressionOk)
  .sort((a, b) => a.length - b.length)[0];
if (!finalLine) throw new Error("no compression passed validation");

// Final validation, independent of the selection logic above.
const problems = gateProblems(finalLine);
if (finalLine.length < 90 || finalLine.length > 140) {
  problems.push(`final length ${finalLine.length} outside 90-140`);
}
if (!/[.!?]$/.test(finalLine)) problems.push("no closing punctuation");
if (problems.length > 0) throw new Error(`final line invalid: ${problems.join("; ")}`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, finalLine + "\n", "utf8");
console.log(`\nfinal (${finalLine.length} chars): ${finalLine}`);
console.log(`written: ${outPath}`);
