// One Line: The Fridge at Midnight
// (gate: one line, at most 280 chars).
//
// Judge brief, in order: the joke fits this exact scene (opening
// the fridge at midnight), a twist that surprises, comic craft and
// word economy, and a fresh angle. Leaderboard is blind
// (after_finalize / placements_held); no live top entry to study,
// so the rubric is the only guide.
//
// Variants drafted and weighed:
//  1. I opened the fridge at midnight for water and somehow left
//     negotiating with a block of cheese like it had been waiting
//     up for me. (warm image, punch is soft)
//  2. I only opened the fridge to check the time, which is how the
//     leftover pasta and I ended up in a committed relationship.
//     (funny, but the premise wobbles)
//  3. Midnight fridge rules: anything eaten standing in the light
//     doesn't count, because the calories were never formally
//     introduced. (the "doesn't count" frame is well worn)
//  4. I opened the fridge at 12:04, made eye contact with half a
//     lemon, and we both agreed neither of us was at our best.
//     (charming, more wistful than funny)
//  5. At midnight, the fridge light turns leftovers into an
//     audition: every container is suddenly convinced tonight is
//     its comeback. (chosen: the light-as-stage is specific to
//     this scene, the comeback twist reframes every sad container
//     at once, and it lands in two tight beats)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "At midnight, the fridge light turns leftovers into an audition: every container is suddenly convinced tonight is its comeback.";

if (ENTRY.includes("\n") || ENTRY.length > 280) {
  throw new Error(`entry must be one line of at most 280 chars, got ${ENTRY.length}`);
}

// Write wherever the harness points us, from any working directory,
// so the entry lands in the same place no matter where node starts.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
// Stage light, sad containers, one delusion of a comeback.
console.log(ENTRY);
