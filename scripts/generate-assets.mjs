import { writeFile } from "node:fs/promises";
import { deflateSync } from "node:zlib";

const WIDTH = 1200;
const HEIGHT = 720;

const PALETTE = {
  background: [248, 249, 250, 255],
  ink: [23, 32, 42, 255],
  blue: [47, 111, 143, 255],
  green: [82, 120, 83, 255],
  brown: [138, 90, 68, 255],
  violet: [108, 92, 231, 255],
  white: [255, 255, 255, 255]
};

function crc32(buffer) {
  let crc = 0xffffffff;
  for (const byte of buffer) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit += 1) {
      crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const typeBuffer = Buffer.from(type);
  const length = Buffer.alloc(4);
  const crc = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuffer, data])));
  return Buffer.concat([length, typeBuffer, data, crc]);
}

function createCanvas(background = PALETTE.background) {
  const pixels = Buffer.alloc(WIDTH * HEIGHT * 4);
  for (let index = 0; index < pixels.length; index += 4) {
    pixels[index] = background[0];
    pixels[index + 1] = background[1];
    pixels[index + 2] = background[2];
    pixels[index + 3] = background[3];
  }
  return pixels;
}

function setPixel(pixels, x, y, color) {
  if (x < 0 || y < 0 || x >= WIDTH || y >= HEIGHT) return;
  const index = (y * WIDTH + x) * 4;
  pixels[index] = color[0];
  pixels[index + 1] = color[1];
  pixels[index + 2] = color[2];
  pixels[index + 3] = color[3];
}

function fillRect(pixels, x, y, width, height, color) {
  for (let row = y; row < y + height; row += 1) {
    for (let col = x; col < x + width; col += 1) {
      setPixel(pixels, col, row, color);
    }
  }
}

function strokeRect(pixels, x, y, width, height, color, size = 4) {
  fillRect(pixels, x, y, width, size, color);
  fillRect(pixels, x, y + height - size, width, size, color);
  fillRect(pixels, x, y, size, height, color);
  fillRect(pixels, x + width - size, y, size, height, color);
}

function line(pixels, x1, y1, x2, y2, color, size = 4) {
  const steps = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1));
  for (let step = 0; step <= steps; step += 1) {
    const x = Math.round(x1 + ((x2 - x1) * step) / steps);
    const y = Math.round(y1 + ((y2 - y1) * step) / steps);
    fillRect(pixels, x - Math.floor(size / 2), y - Math.floor(size / 2), size, size, color);
  }
}

function arrow(pixels, x1, y1, x2, y2, color) {
  line(pixels, x1, y1, x2, y2, color, 5);
  const direction = Math.atan2(y2 - y1, x2 - x1);
  const left = direction + Math.PI * 0.82;
  const right = direction - Math.PI * 0.82;
  line(pixels, x2, y2, x2 + Math.round(Math.cos(left) * 22), y2 + Math.round(Math.sin(left) * 22), color, 5);
  line(pixels, x2, y2, x2 + Math.round(Math.cos(right) * 22), y2 + Math.round(Math.sin(right) * 22), color, 5);
}

function encodePng(pixels) {
  const rows = [];
  for (let y = 0; y < HEIGHT; y += 1) {
    rows.push(Buffer.from([0]));
    rows.push(pixels.subarray(y * WIDTH * 4, (y + 1) * WIDTH * 4));
  }

  const header = Buffer.alloc(13);
  header.writeUInt32BE(WIDTH, 0);
  header.writeUInt32BE(HEIGHT, 4);
  header[8] = 8;
  header[9] = 6;
  header[10] = 0;
  header[11] = 0;
  header[12] = 0;

  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", header),
    chunk("IDAT", deflateSync(Buffer.concat(rows))),
    chunk("IEND", Buffer.alloc(0))
  ]);
}

function card(pixels, x, y, width, height, color) {
  fillRect(pixels, x, y, width, height, PALETTE.white);
  strokeRect(pixels, x, y, width, height, color, 6);
}

function architecture() {
  const pixels = createCanvas();
  card(pixels, 70, 190, 230, 120, PALETTE.blue);
  card(pixels, 365, 190, 230, 120, PALETTE.green);
  card(pixels, 660, 190, 230, 120, PALETTE.brown);
  card(pixels, 955, 190, 190, 120, PALETTE.violet);
  card(pixels, 365, 440, 230, 120, PALETTE.green);
  card(pixels, 660, 440, 230, 120, PALETTE.brown);
  arrow(pixels, 300, 250, 365, 250, PALETTE.ink);
  arrow(pixels, 595, 250, 660, 250, PALETTE.ink);
  arrow(pixels, 890, 250, 955, 250, PALETTE.ink);
  arrow(pixels, 480, 310, 480, 440, PALETTE.ink);
  arrow(pixels, 775, 310, 775, 440, PALETTE.ink);
  return encodePng(pixels);
}

function workflow() {
  const pixels = createCanvas([251, 250, 247, 255]);
  card(pixels, 85, 190, 190, 110, PALETTE.blue);
  card(pixels, 330, 190, 190, 110, PALETTE.green);
  card(pixels, 575, 190, 190, 110, PALETTE.brown);
  card(pixels, 820, 190, 190, 110, PALETTE.violet);
  card(pixels, 410, 450, 380, 120, PALETTE.ink);
  arrow(pixels, 275, 245, 330, 245, PALETTE.ink);
  arrow(pixels, 520, 245, 575, 245, PALETTE.ink);
  arrow(pixels, 765, 245, 820, 245, PALETTE.ink);
  arrow(pixels, 425, 300, 560, 450, PALETTE.ink);
  arrow(pixels, 670, 300, 620, 450, PALETTE.ink);
  arrow(pixels, 915, 300, 790, 510, PALETTE.ink);
  return encodePng(pixels);
}

await writeFile("assets/architecture.png", architecture());
await writeFile("assets/workflow.png", workflow());
