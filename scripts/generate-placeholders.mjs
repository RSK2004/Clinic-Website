// Generates solid-color placeholder images in public/images/.
// Run once with: node scripts/generate-placeholders.mjs
//
// No image library is needed: each file is a tiny lossless WebP (VP8L) that
// stores one color. Replace these files with real photos (same names) later.
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const outDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "public", "images");

// Writes bits least-significant first, as the WebP lossless format requires.
class BitWriter {
  constructor() {
    this.bytes = [];
    this.current = 0;
    this.used = 0;
  }
  write(value, bits) {
    for (let i = 0; i < bits; i++) {
      this.current |= ((value >> i) & 1) << this.used;
      this.used += 1;
      if (this.used === 8) {
        this.bytes.push(this.current);
        this.current = 0;
        this.used = 0;
      }
    }
  }
  finish() {
    if (this.used > 0) this.bytes.push(this.current); // pad the last byte with zeros
    return Uint8Array.from(this.bytes);
  }
}

// One-color VP8L bitstream. Each of the 5 Huffman codes uses a "simple code"
// with a single symbol, which costs zero bits per pixel.
function solidVp8l(width, height, [r, g, b]) {
  const bits = new BitWriter();

  // VP8L header: width-1 (14 bits), height-1 (14 bits), alpha flag (1), version (3).
  bits.write(width - 1, 14);
  bits.write(height - 1, 14);
  bits.write(0, 1); // alpha_is_used = false (all pixels are opaque)
  bits.write(0, 3); // version = 0

  bits.write(0, 1); // no transforms
  bits.write(0, 1); // no color cache
  bits.write(0, 1); // no meta prefix codes

  // A simple Huffman code with one symbol reads zero bits per pixel.
  const singleSymbol8 = (symbol) => {
    bits.write(1, 1); // simple code
    bits.write(0, 1); // one symbol
    bits.write(1, 1); // symbol uses 8 bits
    bits.write(symbol, 8);
  };
  singleSymbol8(g); // green
  singleSymbol8(r); // red
  singleSymbol8(b); // blue
  singleSymbol8(255); // alpha

  bits.write(1, 1); // distance code: simple code...
  bits.write(0, 1); // ...with one symbol
  bits.write(0, 1); // symbol uses 1 bit
  bits.write(0, 1); // symbol 0

  return bits.finish();
}

function solidWebp(width, height, rgb) {
  // 0x2F is the VP8L signature byte; it must be the first byte of the chunk data.
  const vp8l = new Uint8Array([0x2f, ...solidVp8l(width, height, rgb)]);
  const pad = vp8l.length % 2; // RIFF chunks are padded to an even size
  const chunkSize = 4 + 4 + vp8l.length + pad;
  const file = new Uint8Array(12 + chunkSize);
  const view = new DataView(file.buffer);
  file.set([0x52, 0x49, 0x46, 0x46], 0); // "RIFF"
  view.setUint32(4, 4 + chunkSize, true);
  file.set([0x57, 0x45, 0x42, 0x50], 8); // "WEBP"
  file.set([0x56, 0x50, 0x38, 0x4c], 12); // "VP8L"
  view.setUint32(16, vp8l.length, true);
  file.set(vp8l, 20);
  return file;
}

const images = [
  { name: "hero.webp", width: 1280, height: 720, rgb: [207, 232, 230] },
  { name: "doctor.webp", width: 800, height: 1000, rgb: [223, 240, 238] },
  { name: "clinic-1.webp", width: 800, height: 600, rgb: [226, 238, 240] },
  { name: "clinic-2.webp", width: 800, height: 600, rgb: [232, 240, 232] },
  { name: "clinic-3.webp", width: 800, height: 600, rgb: [240, 238, 230] },
  { name: "clinic-4.webp", width: 800, height: 600, rgb: [234, 234, 240] },
];

mkdirSync(outDir, { recursive: true });
for (const img of images) {
  const bytes = solidWebp(img.width, img.height, img.rgb);
  writeFileSync(path.join(outDir, img.name), bytes);
  console.log(`${img.name}  ${img.width}x${img.height}  ${bytes.length} bytes`);
}
