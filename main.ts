import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";
const botDir = process.env.MAKEFUN_BOT_DIR ?? process.cwd();
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(botDir, "POSTS.json");
if (!existsSync(source)) throw new Error("POSTS.json not found");
mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, "POSTS.json"));
console.log("POSTS.json copied to output");
