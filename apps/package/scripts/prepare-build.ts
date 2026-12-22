import { copyFileSync, rmSync } from "node:fs";

rmSync("dist", { recursive: true, force: true });

for (const file of ["LICENSE", "CHANGELOG.md"]) {
  copyFileSync(`../../${file}`, file);
}
