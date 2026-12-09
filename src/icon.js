'use strict';
// Icône du tray générée en code : pastille bleue avec un « Q » blanc. Buffer BGRA 32×32.

const SIZE = 32;

function trayIconBitmap() {
  const buf = Buffer.alloc(SIZE * SIZE * 4);
  const c = (SIZE - 1) / 2;
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const i = (y * SIZE + x) * 4;
      const d = Math.hypot(x - c, y - c);
      let rgb = null; // [r, g, b]
      if (d <= 15.5) rgb = [0x25, 0x63, 0xeb]; // disque bleu
      if (d >= 6.5 && d <= 10 && rgb) rgb = [255, 255, 255]; // anneau du Q
      if (rgb && x >= 17 && x <= 25 && y >= 17 && y <= 25 && Math.abs(x - y) <= 1) {
        rgb = [255, 255, 255]; // queue du Q
      }
      if (rgb) {
        buf[i] = rgb[2]; buf[i + 1] = rgb[1]; buf[i + 2] = rgb[0]; buf[i + 3] = 255;
      }
    }
  }
  return buf;
}

module.exports = { SIZE, trayIconBitmap };
