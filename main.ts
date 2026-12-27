import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const input = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

for (const name of readdirSync(input)) {
  const text = readFileSync(input + "/" + name, "utf8");
  let result = text.split("\n")
    .map((line) => line.replace(/([^])([^])/gu, "$2$1")).join("\n");
  if (result && !result.endsWith("\n")) result += "\n";
  writeFileSync(output + "/" + name.replace(".in", ".out"), result);
}
