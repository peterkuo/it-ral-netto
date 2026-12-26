// Custom minimalist stacked-bar & ledger icon for it-ral-netto (#f5f3ec & #d9a441 on #2f5746 sage).
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

function inRoundRect(px, py, x, y, w, h, r) {
  const cx = Math.max(x + r, Math.min(x + w - r, px));
  const cy = Math.max(y + r, Math.min(y + h - r, py));
  if (px >= x + r && px <= x + w - r && py >= y && py <= y + h) return true;
  if (py >= y + r && py <= y + h - r && px >= x && px <= x + w) return true;
  return Math.hypot(px - cx, py - cy) <= r;
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  const pad = n * 0.16;
  const w = n - pad * 2;
  const r = n * 0.04;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x + 0.5;
      const v = y + 0.5;
      let color = 0x2f5746;
      // Top horizontal split bar (Net vs Tax/INPS)
      if (inRoundRect(u, v, pad, n * 0.24, w * 0.64, n * 0.12, r)) {
        color = 0xf5f3ec;
      } else if (inRoundRect(u, v, pad + w * 0.68, n * 0.24, w * 0.32, n * 0.12, r)) {
        color = 0xd9a441;
      } else if (inRoundRect(u, v, pad, n * 0.46, w * 0.84, n * 0.08, r * 0.7)) {
        color = 0xe6eee9;
      } else if (inRoundRect(u, v, pad, n * 0.62, w * 0.54, n * 0.08, r * 0.7)) {
        color = 0xe6eee9;
      } else if (inRoundRect(u, v, pad, n * 0.76, w * 0.70, n * 0.06, r * 0.6)) {
        color = 0xf5f3ec;
      }
      data.writeUIntBE(color, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
