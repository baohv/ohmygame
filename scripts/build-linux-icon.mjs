// Converts build/icon-macos.svg into build/icon.png for Linux packages.
// Run with: bun run build:linux-icon
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import sharp from "sharp";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const source = join(root, "build/icon-macos.svg");
const output = join(root, "build/icon.png");

// electron-builder derives the other Linux icon sizes from this 512px square.
await sharp(source).resize(512, 512).png().toFile(output);

console.log(`Generated ${output} at 512x512`);
