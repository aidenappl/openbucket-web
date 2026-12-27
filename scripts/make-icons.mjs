// Renders the home-screen icons in public/icons/ from public/OpenBucket-Logo.svg.
// Run with `node scripts/make-icons.mjs` after changing the logo. Uses sharp, which
// Next.js already installs (no new dependency).
//
// The logo is a rounded navy tile; iOS and Android round the corners themselves, so
// every icon here is the same artwork made full-bleed (rx=0). The cube sits well inside
// the 80 % safe circle a maskable icon needs, so one square serves "any" and "maskable".
import { readFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const svg = readFileSync(join(root, "public/OpenBucket-Logo.svg"), "utf8").replace(
  /<rect width="512" height="512" rx="120"/,
  '<rect width="512" height="512" rx="0"',
);
const out = join(root, "public/icons");
mkdirSync(out, { recursive: true });

const icons = [
  ["icon-192.png", 192],
  ["icon-512.png", 512],
  ["maskable-512.png", 512],
  ["apple-touch-icon.png", 180],
];
for (const [name, size] of icons) {
  await sharp(Buffer.from(svg), { density: 72 * (size / 512) * 4 })
    .resize(size, size)
    .flatten({ background: "#0f172a" })
    .png()
    .toFile(join(out, name));
  console.log(`public/icons/${name} ${size}x${size}`);
}
