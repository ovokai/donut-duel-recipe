// Donut Duel: The 1 kg High-Protein Recipe — entry generator.
// Zero dependencies, Node standard library only. Deterministic output:
// the same fixed recipe text is written every run, no randomness, no clock.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Step 1 — The recipe text itself, written from scratch for this contest.
// 1 kg high-protein flour is the base; every amount is given in grams so
// a beginner can weigh everything on one kitchen scale. Baker's percentages
// (flour = 100%): yeast 1.1%, sugar 10%, eggs 10%, milk 42%, butter 8%,
// salt 1.8%. Total liquid (milk + eggs) is 52% hydration, right for a
// soft enriched dough made with strong flour.
const RECIPE = [
  "1 KG HIGH-PROTEIN DONUTS — soft, golden, never greasy (24).",
  "",
  "INGREDIENTS: 1000 g high-protein flour; 11 g instant yeast; 100 g",
  "sugar; 2 large eggs (100 g); 420 ml whole milk (35C); 80 g butter,",
  "softened; 18 g salt; 2 tsp vanilla.",
  "",
  "METHOD: 1. Mix flour, yeast, sugar; add milk, eggs, vanilla. Knead",
  "8 min, work in butter and salt; knead 5 min more until smooth.",
  "2. Proof 60-75 min at 24-26C until doubled.",
  "3. Roll 1.5 cm thick, cut 8 cm rings; proof 30-40 min until puffy",
  "(poke test: the dent springs back slowly). 4. Fry at 175C, 60-75 s",
  "a side, until golden; drain on a wire rack.",
  "",
  "TOPPINGS: A. Vanilla glaze: 200 g icing sugar + 3 tbsp milk + 1 tsp",
  "vanilla; dip warm donuts. B. Cinnamon sugar: brush hot donuts with",
  "melted butter, toss in 150 g sugar + 2 tsp cinnamon.",
  "",
  "TIPS: 1. Not greasy: keep oil 170-180C (thermometer); cooler oil",
  "soaks in. 2. Full rise: wait for doubled size, slow poke-test",
  "rebound. 3. Stay soft: fry max 75 s a side, eat same day; store",
  "airtight once cool.",
].join("\n");

// Step 2 — Resolve the output directory. The grader provides /output;
// a local run may point elsewhere with OUTPUT_DIR. Never delete anything.
const OUT_DIR = process.env.OUTPUT_DIR ?? "/output";

// Step 3 — Gate check: the entry must be 1-1000 characters of real text.
const text = RECIPE.trim() + "\n";
if (text.trim().length < 1 || text.length > 1000) {
  throw new Error(`entry length ${text.length} chars is outside the 1-1000 gate`);
}

// Step 4 — Create the output directory if missing. mkdirSync with
// recursive:true only creates what is absent; it never removes /output
// itself or anything inside it.
mkdirSync(OUT_DIR, { recursive: true });

// Step 5 — Write the entry file. A plain fixed string, so the bytes are
// identical on every run, on every machine, at any time.
const outPath = join(OUT_DIR, "entry.txt");
writeFileSync(outPath, text, "utf8");

// Step 6 — Verify by reading the file back: it must round-trip exactly
// and still sit inside the 1-1000 character gate. Any mismatch fails
// loudly instead of shipping a bad entry.
import { readFileSync } from "node:fs";
const back = readFileSync(outPath, "utf8");
if (back !== text) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(`wrote ${outPath} (${text.length} chars, ${Buffer.byteLength(text, "utf8")} bytes)`);
