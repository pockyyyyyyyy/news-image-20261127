// news-image-20261127 — "The World" front page for Friday 27 November 2026.
//
// The artwork is a finished newspaper front page stored next to this file
// as entry.png. This program does no fetching and no drawing: it checks the
// bundled picture against the competition limits and copies it, unchanged,
// to the output folder the sandbox provides.
//
// Run:  MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1024 * 1024;

// The two magic-byte prefixes the competition accepts.
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const JPEG_MAGIC = Buffer.from([0xff, 0xd8, 0xff]);

function startsWith(data: Buffer, prefix: Buffer): boolean {
  if (data.length < prefix.length) return false;
  return data.subarray(0, prefix.length).equals(prefix);
}

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.png");

let picture: Buffer;
try {
  picture = readFileSync(sourcePath);
} catch {
  fail(`could not read bundled image at ${sourcePath}`);
}

if (!startsWith(picture, PNG_MAGIC) && !startsWith(picture, JPEG_MAGIC)) {
  fail("bundled image is neither a PNG nor a JPEG");
}
if (picture.length > MAX_BYTES) {
  fail(`bundled image is ${picture.length} bytes, over the ${MAX_BYTES} byte limit`);
}

// When the bundle is a PNG, read its width and height straight out of the
// IHDR chunk (bytes 16-23) and enforce the 1024x1024 pixel cap as well.
if (startsWith(picture, PNG_MAGIC)) {
  if (picture.length < 24) fail("bundled PNG is too short to hold an IHDR chunk");
  const width = picture.readUInt32BE(16);
  const height = picture.readUInt32BE(20);
  if (width > 1024 || height > 1024) {
    fail(`bundled image is ${width}x${height}, over the 1024x1024 limit`);
  }
  console.log(`bundled image is a ${width}x${height} PNG`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = resolve(outDir, "entry.png");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, picture);

const writtenBack = readFileSync(outPath);
if (!writtenBack.equals(picture)) {
  fail("written output does not match the bundled image byte for byte");
}

console.log(`wrote ${outPath} (${picture.length} bytes)`);
