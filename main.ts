// Donut Duel: The 1 kg High-Protein Recipe
// Writes one complete donut recipe for 1 kg of high-protein flour
// to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).
// Deterministic, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `1 KG HIGH-PROTEIN FLOUR DONUTS (about 30)

INGREDIENTS: 1 kg high-protein flour, 11 g instant yeast, 120 g sugar, 2 eggs (100 g), 500 ml warm milk, 80 g soft butter, 10 g salt.

DOUGH: Mix flour, yeast, sugar and salt. Add eggs and warm milk (40°C). Knead 10 min until smooth, add butter, knead 8 min more until elastic and windowpane-thin.

PROOF: Cover and rest 60 min until doubled. Punch down, roll 1.5 cm thick, cut rings, rest 30 min until puffy.

FRY: Heat oil to 170-175°C. Fry 60-90 sec per side until golden. Drain on a rack, not paper towels.

GLAZES: (1) Sugar glaze: 200 g icing sugar + 3 tbsp milk + vanilla. (2) Chocolate: 150 g melted dark chocolate + 2 tbsp butter.

TIPS: (1) Oil below 170°C makes greasy donuts - keep it hot. (2) Never over-proof, or donuts collapse in the oil. (3) Fry in small batches so the oil stays hot; eat the same day for maximum softness.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const charCount = [...RECIPE].length;
// Gate: entry.txt must be UTF-8 text of 1-1000 characters.
if (charCount < 1 || charCount > 1000) {
  throw new Error(`Recipe is ${charCount} characters; gate requires 1-1000.`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`Wrote ${charCount} characters to ${join(outDir, "entry.txt")}`);
