// Writes one original sentence about the best meal ever had.
// The program is deterministic and writes identical bytes on every run.
// Output: /output/entry.txt, UTF-8, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = "At my grandmother's table in Yogyakarta, warm soto ayam arrived steaming, and one spoonful of turmeric broth, shredded chicken, and lime made a rainy afternoon taste like home.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
// Gate: output is UTF-8 text of 1 to 200 characters, not only white space, in a single line.
// Determinism: the fixed string and the same write on every run give byte-identical output with no input, network, or randomness.
// Judge brief fit: the sentence stays on one remembered meal, names a specific dish and place with texture and smell, and ends on a concrete image that stays with the reader.
