// Best turn-based tactics game entry (TypeScript mirror).
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "07-turn-based-tactics.html");
const outDir = "/output";
const out = join(outDir, "entry.html");

mkdirSync(outDir, { recursive: true });
copyFileSync(source, out);
console.log(out);
