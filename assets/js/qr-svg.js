/* ============================================================================
   Pure-JS ISO/IEC 18004 QR Code SVG Generator (Byte Mode, Version 1–10, ECC-M)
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

// ISO/IEC 18004 ECC-M Version Specs (V1–V10):
// v, size, totalDataBytes, ecBytesPerBlock, numBlocks, alignmentCoords
const QR_SPECS_M = [
  { v: 1, size: 21, data: 16, ec: 10, blocks: 1, align: [] },
  { v: 2, size: 25, data: 28, ec: 16, blocks: 1, align: [6, 18] },
  { v: 3, size: 29, data: 44, ec: 26, blocks: 1, align: [6, 22] },
  { v: 4, size: 33, data: 64, ec: 18, blocks: 2, align: [6, 26] },
  { v: 5, size: 37, data: 86, ec: 24, blocks: 2, align: [6, 30] },
  { v: 6, size: 41, data: 108, ec: 16, blocks: 4, align: [6, 34] },
  { v: 7, size: 45, data: 124, ec: 18, blocks: 4, align: [6, 22, 38] },
  { v: 8, size: 49, data: 154, ec: 22, blocks: 4, align: [6, 24, 42] },
  { v: 9, size: 53, data: 182, ec: 22, blocks: 5, align: [6, 26, 46] },
  { v: 10, size: 57, data: 216, ec: 26, blocks: 5, align: [6, 28, 50] }
];

function maxByteCapacity(spec) {
  const headerBits = spec.v <= 9 ? 12 : 20; // 4-bit mode + 8-bit or 16-bit byte count
  return Math.floor((spec.data * 8 - headerBits) / 8);
}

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

function computeVersionBits(version) {
  let d = version << 12;
  const poly = 0b1111100100101;
  for (let i = 17; i >= 12; i--) {
    if ((d >>> i) & 1) d ^= poly << (i - 12);
  }
  return (version << 12) | d;
}

function maskCondition(maskPattern, r, c) {
  switch (maskPattern) {
    case 0:
      return (r + c) % 2 === 0;
    case 1:
      return r % 2 === 0;
    case 2:
      return c % 3 === 0;
    case 3:
      return (r + c) % 3 === 0;
    case 4:
      return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
    case 5:
      return ((r * c) % 2) + ((r * c) % 3) === 0;
    case 6:
      return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
    case 7:
      return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
    default:
      return false;
  }
}

function scoreMaskPenalty(grid) {
  const n = grid.length;
  let penalty = 0;

  // Rule 1: 5+ consecutive same-color modules in row or column
  for (let r = 0; r < n; r++) {
    let runColor = grid[r][0];
    let runLen = 1;
    for (let c = 1; c < n; c++) {
      if (grid[r][c] === runColor) {
        runLen++;
      } else {
        if (runLen >= 5) penalty += 3 + (runLen - 5);
        runColor = grid[r][c];
        runLen = 1;
      }
    }
    if (runLen >= 5) penalty += 3 + (runLen - 5);
  }
  for (let c = 0; c < n; c++) {
    let runColor = grid[0][c];
    let runLen = 1;
    for (let r = 1; r < n; r++) {
      if (grid[r][c] === runColor) {
        runLen++;
      } else {
        if (runLen >= 5) penalty += 3 + (runLen - 5);
        runColor = grid[r][c];
        runLen = 1;
      }
    }
    if (runLen >= 5) penalty += 3 + (runLen - 5);
  }

  // Rule 2: 2x2 same-color blocks
  for (let r = 0; r < n - 1; r++) {
    for (let c = 0; c < n - 1; c++) {
      const v = grid[r][c];
      if (grid[r][c + 1] === v && grid[r + 1][c] === v && grid[r + 1][c + 1] === v) {
        penalty += 3;
      }
    }
  }

  // Rule 3: 1:1:3:1:1 finder-like pattern (1011101) with 4 light modules on either side
  const isFinderLike = (arr, start) =>
    arr[start] === 1 &&
    arr[start + 1] === 0 &&
    arr[start + 2] === 1 &&
    arr[start + 3] === 1 &&
    arr[start + 4] === 1 &&
    arr[start + 5] === 0 &&
    arr[start + 6] === 1;

  for (let r = 0; r < n; r++) {
    const row = grid[r];
    for (let c = 0; c <= n - 11; c++) {
      const leftPad = row[c] === 0 && row[c + 1] === 0 && row[c + 2] === 0 && row[c + 3] === 0 && isFinderLike(row, c + 4);
      const rightPad = isFinderLike(row, c) && row[c + 7] === 0 && row[c + 8] === 0 && row[c + 9] === 0 && row[c + 10] === 0;
      if (leftPad || rightPad) penalty += 40;
    }
  }
  const colArr = new Int8Array(n);
  for (let c = 0; c < n; c++) {
    for (let r = 0; r < n; r++) colArr[r] = grid[r][c];
    for (let r = 0; r <= n - 11; r++) {
      const topPad = colArr[r] === 0 && colArr[r + 1] === 0 && colArr[r + 2] === 0 && colArr[r + 3] === 0 && isFinderLike(colArr, r + 4);
      const botPad = isFinderLike(colArr, r) && colArr[r + 7] === 0 && colArr[r + 8] === 0 && colArr[r + 9] === 0 && colArr[r + 10] === 0;
      if (topPad || botPad) penalty += 40;
    }
  }

  // Rule 4: Proportion of dark modules relative to 50%
  let dark = 0;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (grid[r][c] === 1) dark++;
    }
  }
  const pct = (dark * 100) / (n * n);
  const dev = Math.min(Math.abs(Math.floor(pct / 5) * 5 - 50), Math.abs(Math.ceil(pct / 5) * 5 - 50));
  penalty += Math.floor(dev / 5) * 10;

  return penalty;
}

function writeFormatInfo(grid, setFixed, n, maskPattern) {
  // ECC-M = 0b00; bits 14 (MSB) -> 0 (LSB)
  const fmt = computeFormatBits(0b00, maskPattern);
  for (let k = 0; k < 15; k++) {
    const bit = (fmt >>> (14 - k)) & 1;

    // Copy 1: around top-left finder
    if (k <= 5) {
      setFixed(8, k, bit);
    } else if (k === 6) {
      setFixed(8, 7, bit);
    } else if (k === 7) {
      setFixed(8, 8, bit);
    } else if (k === 8) {
      setFixed(7, 8, bit);
    } else {
      setFixed(14 - k, 8, bit);
    }

    // Copy 2: bottom-left vertical & top-right horizontal
    if (k <= 6) {
      setFixed(n - 1 - k, 8, bit);
    } else {
      setFixed(8, n - 15 + k, bit);
    }
  }
}

export function createQrMatrix(text) {
  const utf8 = new TextEncoder().encode(String(text || ''));
  const spec = QR_SPECS_M.find((s) => utf8.length <= maxByteCapacity(s)) || QR_SPECS_M[QR_SPECS_M.length - 1];
  const n = spec.size;
  const baseGrid = Array.from({ length: n }, () => new Int8Array(n).fill(-1));
  const reserved = Array.from({ length: n }, () => new Uint8Array(n));

  const setFixedOn = (targetGrid, r, c, val) => {
    if (r >= 0 && r < n && c >= 0 && c < n) {
      targetGrid[r][c] = val ? 1 : 0;
      reserved[r][c] = 1;
    }
  };
  const setFixed = (r, c, val) => setFixedOn(baseGrid, r, c, val);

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

  // Alignment patterns (drawn BEFORE timing patterns; only skip the 3 finder regions)
  if (spec.align.length) {
    for (const r of spec.align) {
      for (const c of spec.align) {
        const inTopLeftFinder = r <= 8 && c <= 8;
        const inTopRightFinder = r <= 8 && c >= n - 8;
        const inBottomLeftFinder = r >= n - 8 && c <= 8;
        if (inTopLeftFinder || inTopRightFinder || inBottomLeftFinder) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dark = Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0);
            setFixed(r + dr, c + dc, dark);
          }
        }
      }
    }
  }

  // Timing patterns
  for (let i = 8; i < n - 8; i++) {
    setFixed(6, i, i % 2 === 0);
    setFixed(i, 6, i % 2 === 0);
  }

  // Dark module & reserve format info strips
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

  // Version Information (18-bit Golay) for Version >= 7
  if (spec.v >= 7) {
    const verBits = computeVersionBits(spec.v);
    for (let i = 0; i < 18; i++) {
      const bit = (verBits >>> i) & 1;
      const a = Math.floor(i / 3);
      const b = n - 11 + (i % 3);
      setFixed(a, b, bit);
      setFixed(b, a, bit);
    }
  }

  // Encode & interleave data + Reed-Solomon ECC codewords
  const clippedBytes = utf8.slice(0, maxByteCapacity(spec));
  const dataCw = encodeByteCodewords(clippedBytes, spec);
  const allCw = buildFinalCodewords(dataCw, spec);
  const bitStream = [];
  for (const byte of allCw) {
    for (let i = 7; i >= 0; i--) bitStream.push((byte >>> i) & 1);
  }

  // Place data bits in zig-zag columns from bottom-right
  let bitIdx = 0;
  let upward = true;
  for (let col = n - 1; col > 0; col -= 2) {
    if (col === 6) col--;
    for (let step = 0; step < n; step++) {
      const row = upward ? n - 1 - step : step;
      for (let dx = 0; dx < 2; dx++) {
        const c = col - dx;
        if (!reserved[row][c]) {
          baseGrid[row][c] = bitIdx < bitStream.length ? bitStream[bitIdx++] : 0;
        }
      }
    }
    upward = !upward;
  }

  // Evaluate all 8 masks and choose lowest penalty score
  let bestGrid = null;
  let bestPenalty = Infinity;
  for (let mask = 0; mask < 8; mask++) {
    const candidate = baseGrid.map((row) => new Int8Array(row));
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (!reserved[r][c] && maskCondition(mask, r, c)) {
          candidate[r][c] ^= 1;
        }
      }
    }
    writeFormatInfo(
      candidate,
      (r, c, val) => {
        candidate[r][c] = val ? 1 : 0;
      },
      n,
      mask
    );
    const penalty = scoreMaskPenalty(candidate);
    if (penalty < bestPenalty) {
      bestPenalty = penalty;
      bestGrid = candidate;
    }
  }

  return bestGrid;
}

export function renderQrSvg(url, fg = '#000000') {
  const grid = createQrMatrix(url);
  const n = grid.length;
  const quiet = 4; // ISO/IEC 18004 requires a 4-module quiet zone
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
