// u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-b7b495f1 — a make.fun
// news-image entry (Node 22, standard library only). The front page is the
// JPEG front-page.jpg beside this file: a one-page newspaper summing up
// Sunday 6 December 2026. This program copies it byte for byte to
// $MAKEFUN_OUTPUT_DIR/entry.png (default /output/entry.png) and checks the
// copy against the gate's caps, failing loudly if it ever drifts past them.
// Deterministic: no network, no clock, no randomness. Run it with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const IMAGE_URL = new URL('./front-page.jpg', import.meta.url);
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const TARGET = join(OUT_DIR, 'entry.png');

const raw = readFileSync(IMAGE_URL);
const faults: string[] = [];
if (raw.length < 3 || raw[0] !== 0xff || raw[1] !== 0xd8 || raw[2] !== 0xff) {
  faults.push('front-page.jpg is not a JPEG (first bytes are not FF D8 FF)');
}
if (raw.length > 1048576) {
  faults.push(`front-page.jpg is ${raw.length} bytes (gate cap is 1048576)`);
}
const dims = frameSize(raw);
if (dims === null) {
  faults.push('front-page.jpg has no readable JPEG frame header');
} else if (dims.width > 1024 || dims.height > 1024) {
  faults.push(`front-page.jpg is ${dims.width}x${dims.height} (gate cap is 1024x1024)`);
}

copyFileSync(IMAGE_URL, TARGET);
const copiedBytes = statSync(TARGET).size;
if (copiedBytes !== raw.length) {
  faults.push(`copy mismatch: wrote ${copiedBytes} bytes, source has ${raw.length}`);
}
if (faults.length > 0) {
  for (const fault of faults) console.error(`main.ts: ${fault}`);
  process.exit(1);
}
const sizeText = dims === null ? 'unknown size' : `${dims.width}x${dims.height}`;
console.error(`main.ts: wrote ${TARGET} (${copiedBytes} bytes, ${sizeText}) — gate caps ok`);

// Width and height from the JPEG's first frame header (SOF), or null when the
// markers run out first. Walks each segment by its declared length.
function frameSize(bytes: Buffer): { width: number; height: number } | null {
  const u16 = (at: number): number => (bytes[at]! << 8) | bytes[at + 1]!;
  let at = 2;
  while (at + 9 <= bytes.length && bytes[at] === 0xff) {
    const marker = bytes[at + 1]!;
    if (marker === 0xff) {
      at += 1;
    } else if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
      at += 2;
    } else if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { width: u16(at + 7), height: u16(at + 5) };
    } else if (marker === 0xd9 || marker === 0xda) {
      return null;
    } else {
      at += 2 + u16(at + 2);
    }
  }
  return null;
}
