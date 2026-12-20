// "One Broccoli, Screaming" — a toddler's treaty terms: the
// vegetable may be eaten, but only as a roller-coaster passenger.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const offer = {
  quantity: "ONE",
  vegetable: "broccoli",
  condition: "it gets to ride the fork like a roller coaster",
  finale: "scream the whole way down, hands up",
};
const line =
  `I will eat ${offer.quantity} ${offer.vegetable} if ${offer.condition} ` +
  `and ${offer.finale}.`;

if (line.length > 120) {
  throw new Error(`treaty exceeds 120 chars: ${line.length}`);
}
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line, "utf8");
console.log(`entry.txt written (${line.length} chars)`);
