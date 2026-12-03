/* ============================================================================
   Minimal Pure-JS QR Code SVG Generator (Byte Mode, Version 1–6, ECC-M)
   Generates scannable crisp SVG QR codes offline with zero external requests.
   ============================================================================ */

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) {
    GF_EXP[i] = GF_EXP[i - 255];
  }
})();

function gfMul(a, b) {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGeneratorPoly(degree) {
  let poly = [1];
  for (let i = 0; i < degree; i++) {
    const next = new Array(poly.length + 1).fill(0);
    const factor = GF_EXP[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], factor);
    }
    poly = next;
  }
  return poly;
}

function rsRemainder(data, ecCount) {
  const gen = rsGeneratorPoly(ecCount);
  const res = new Array(data.length + ecCount).fill(0);
  for (let i = 0; i < data.length; i++) res[i] = data[i];
  for (let i = 0; i < data.length; i++) {
    const coef = res[i];
    if (coef !== 0) {
      for (let j = 0; j < gen.length; j++) {
        res[i + j] ^= gfMul(gen[j], coef);
      }
    }
  }
  return res.slice(data.length);
}

// Version specs for ECC-M: [version, size, totalDataBytes, ecBytesPerBlock, numBlocks, alignmentCoords]
const QR_SPECS_M = [
  { v: 1, size: 21, data: 16, ec: 10, blocks: 1, align: [] },
  { v: 2, size: 25, data: 28, ec: 16, blocks: 1, align: [6, 18] },
  { v: 3, size: 29, data: 44, ec: 26, blocks: 1, align: [6, 22] },
  { v: 4, size: 33, data: 64, ec: 18, blocks: 2, align: [6, 26] },
  { v: 5, size: 37, data: 86, ec: 24, blocks: 2, align: [6, 30] },
  { v: 6, size: 41, data: 108, ec: 16, blocks: 4, align: [6, 34] },
  { v: 7, size: 45, data: 124, ec: 18, blocks: 4, align: [6, 22, 38] }
];

function encodeByteCodewords(bytes, spec) {
  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
  };
  pushBits(0b0100, 4); // Byte mode
  pushBits(bytes.length, spec.v <= 9 ? 8 : 16);
  for (const b of bytes) pushBits(b, 8);
  const maxBits = spec.data * 8;
  const termLen = Math.min(4, maxBits - bits.length);
  pushBits(0, termLen);
  while (bits.length % 8 !== 0) bits.push(0);
  const padBytes = [0xec, 0x11];
  let padIdx = 0;
  while (bits.length < maxBits) {
    pushBits(padBytes[padIdx % 2], 8);
    padIdx++;
  }
  const codewords = [];
  for (let i = 0; i < bits.length; i += 8) {
    let val = 0;
    for (let j = 0; j < 8; j++) val = (val << 1) | bits[i + j];
    codewords.push(val);
  }
  return codewords;
}

function buildFinalCodewords(dataCodewords, spec) {
  const blocks = [];
  const ecBlocks = [];
  const baseLen = Math.floor(spec.data / spec.blocks);
  const extra = spec.data % spec.blocks;
  let offset = 0;
  for (let b = 0; b < spec.blocks; b++) {
    const len = baseLen + (b >= spec.blocks - extra ? 1 : 0);
    const slice = dataCodewords.slice(offset, offset + len);
    offset += len;
    blocks.push(slice);
    ecBlocks.push(rsRemainder(slice, spec.ec));
  }
  const out = [];
  const maxDataLen = Math.max(...blocks.map((b) => b.length));
  for (let i = 0; i < maxDataLen; i++) {
    for (const blk of blocks) {
      if (i < blk.length) out.push(blk[i]);
    }
  }
  for (let i = 0; i < spec.ec; i++) {
    for (const ec of ecBlocks) out.push(ec[i]);
  }
  return out;
}

function computeFormatBits(eccBits2, maskPattern) {
  const data = (eccBits2 << 3) | maskPattern;
  let d = data << 10;
  const poly = 0b10100110111;
  for (let i = 14; i >= 10; i--) {
    if ((d >>> i) & 1) d ^= poly << (i - 10);
  }
  return ((data << 10) | d) ^ 0b101010000010010;
}

function createQrMatrix(text) {
  const utf8 = new TextEncoder().encode(String(text || ''));
  const spec = QR_SPECS_M.find((s) => utf8.length + 2 <= s.data) || QR_SPECS_M[QR_SPECS_M.length - 1];
  const n = spec.size;
  const grid = Array.from({ length: n }, () => new Int8Array(n).fill(-1));
  const reserved = Array.from({ length: n }, () => new Uint8Array(n));

  const setFixed = (r, c, val) => {
    if (r >= 0 && r < n && c >= 0 && c < n) {
      grid[r][c] = val ? 1 : 0;
      reserved[r][c] = 1;
    }
  };

  const drawFinder = (r0, c0) => {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        const rr = r0 + r;
        const cc = c0 + c;
        if (rr < 0 || rr >= n || cc < 0 || cc >= n) continue;
        const inOuter = r >= 0 && r <= 6 && c >= 0 && c <= 6;
        const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
        const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        setFixed(rr, cc, inOuter && (isBorder || isCenter));
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, n - 7);
  drawFinder(n - 7, 0);

  for (let i = 8; i < n - 8; i++) {
    setFixed(6, i, i % 2 === 0);
    setFixed(i, 6, i % 2 === 0);
  }

  if (spec.align.length) {
    for (const r of spec.align) {
      for (const c of spec.align) {
        if (reserved[r][c]) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dark = Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0);
            setFixed(r + dr, c + dc, dark);
          }
        }
      }
    }
  }

  // Reserve format info & dark module
  setFixed(4 * spec.v + 9, 8, true);
  for (let i = 0; i <= 8; i++) {
    if (i !== 6) {
      reserved[8][i] = 1;
      reserved[i][8] = 1;
    }
  }
  for (let i = n - 8; i < n; i++) {
    reserved[8][i] = 1;
    reserved[i][8] = 1;
  }

  const dataCw = encodeByteCodewords(utf8, spec);
  const allCw = buildFinalCodewords(dataCw, spec);
  const bitStream = [];
  for (const byte of allCw) {
    for (let i = 7; i >= 0; i--) bitStream.push((byte >>> i) & 1);
  }

  let bitIdx = 0;
  let upward = true;
  for (let col = n - 1; col > 0; col -= 2) {
    if (col === 6) col--;
    for (let step = 0; step < n; step++) {
      const row = upward ? n - 1 - step : step;
      for (let dx = 0; dx < 2; dx++) {
        const c = col - dx;
        if (!reserved[row][c]) {
          const bit = bitIdx < bitStream.length ? bitStream[bitIdx++] : 0;
          grid[row][c] = bit;
        }
      }
    }
    upward = !upward;
  }

  // Mask pattern 0: (r + c) % 2 === 0
  const mask = 0;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (!reserved[r][c] && (r + c) % 2 === 0) {
        grid[r][c] ^= 1;
      }
    }
  }

  // Write format bits (ECC-M = 00, mask = 000)
  const fmt = computeFormatBits(0b00, mask);
  for (let i = 0; i <= 5; i++) setFixed(8, i, (fmt >>> i) & 1);
  setFixed(8, 7, (fmt >>> 6) & 1);
  setFixed(8, 8, (fmt >>> 7) & 1);
  setFixed(7, 8, (fmt >>> 8) & 1);
  for (let i = 9; i < 15; i++) setFixed(14 - i, 8, (fmt >>> i) & 1);
  for (let i = 0; i < 8; i++) setFixed(n - 1 - i, 8, (fmt >>> i) & 1);
  for (let i = 8; i < 15; i++) setFixed(8, n - 15 + i, (fmt >>> i) & 1);

  return grid;
}

export function renderQrSvg(url, fg = '#0C343A') {
  const grid = createQrMatrix(url);
  const n = grid.length;
  const quiet = 2;
  const total = n + quiet * 2;
  let rects = '';
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (grid[r][c] === 1) {
        rects += `<rect x="${c + quiet}" y="${r + quiet}" width="1" height="1"/>`;
      }
    }
  }
  return `<svg viewBox="0 0 ${total} ${total}" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" role="img" aria-label="QR Code for SkillConnect Android Download">
    <rect width="${total}" height="${total}" fill="#ffffff"/>
    <g fill="${fg}">${rects}</g>
  </svg>`;
}
