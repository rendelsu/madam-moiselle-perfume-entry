import fs from "fs";

// Madam Moiselle perfume formula: top, heart, and base notes in drops,
// maceration, and safety notes, kept inside the 1-280 character gate.
process.umask(0o022);

const line =
  "In 10ml perfumer's alcohol, drops: orange 4, mandarin 3, bergamot 3, orange blossom 2; Turkish rose 5, jasmine 3, ylang-ylang 2, mimosa 2; patchouli 3, white musk 3, vanilla 2, vetiver 1, tonka 2, opoponax 1. Macerate dark 14 days, shake daily; patch-test, avoid flame/eyes.";

const outDir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = outDir + "/entry.txt";
fs.writeFileSync(outFile, line + "\n", "utf8");
fs.chmodSync(outFile, 0o644);
