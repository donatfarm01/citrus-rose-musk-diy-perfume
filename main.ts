import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const recipe = `Citrus Rose Musk — an original inspired-by blend

You need: a clean 30 ml spray bottle, perfumer's alcohol, and skin-safe fragrance/essential oils.
Base: 9 drops white musk, 6 patchouli, 6 vanilla, 3 vetiver.
Heart: 8 May rose, 6 jasmine, 5 lychee.
Top: 9 Sicilian orange, 8 bergamot FCF.

1. Add the base to the bottle, swirl 10 seconds.
2. Add the heart. The trick: lychee bridges rose and citrus so neither shouts.
3. Add the top last, then about 27 ml perfumer's alcohol.
4. Cap, shake gently, rest overnight in a dark cupboard; shake again.
5. Test on paper at once, after 30 minutes, and next morning. Too sharp: +2 drops vanilla. Too sweet: +2 bergamot. Too faint: +2 each rose and musk.

Patch-test first, keep from flame, and follow each oil's skin-use limits.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${recipe.length + 1} characters to /output/entry.txt`);
