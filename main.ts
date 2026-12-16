import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I invented user zero to pass one test; he now owns the backups, receives the invoices, and is the only admin who never resigned. Zero runs prod.";

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), excuse + "\n", "utf8");
console.log(excuse);
