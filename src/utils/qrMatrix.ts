/**
 * Generates a deterministic 25x25 Version-2-style QR matrix with authentic
 * 7x7 finder patterns, separators, timing patterns, alignment marker, and
 * hash-seeded data modules for crisp SVG rendering on physical security seals.
 */
export const QR_SIZE = 25;

function fnv1aHash(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

function setFinder(grid: (number | null)[][], row: number, col: number): void {
  for (let r = -1; r <= 7; r++) {
    for (let c = -1; c <= 7; c++) {
      const rr = row + r;
      const cc = col + c;
      if (rr < 0 || rr >= QR_SIZE || cc < 0 || cc >= QR_SIZE) continue;
      if (r === -1 || r === 7 || c === -1 || c === 7) {
        grid[rr][cc] = 0;
      } else if (
        r === 0 ||
        r === 6 ||
        c === 0 ||
        c === 6 ||
        (r >= 2 && r <= 4 && c >= 2 && c <= 4)
      ) {
        grid[rr][cc] = 1;
      } else {
        grid[rr][cc] = 0;
      }
    }
  }
}

function setAlignment(grid: (number | null)[][], centerR: number, centerC: number): void {
  for (let r = -2; r <= 2; r++) {
    for (let c = -2; c <= 2; c++) {
      const rr = centerR + r;
      const cc = centerC + c;
      const dist = Math.max(Math.abs(r), Math.abs(c));
      grid[rr][cc] = dist === 2 || dist === 0 ? 1 : 0;
    }
  }
}

export function generateQrMatrix(payload: string): boolean[][] {
  const grid: (number | null)[][] = Array.from({ length: QR_SIZE }, () =>
    Array.from({ length: QR_SIZE }, () => null),
  );

  // 3 Corner finder patterns + white separators
  setFinder(grid, 0, 0);
  setFinder(grid, 0, QR_SIZE - 7);
  setFinder(grid, QR_SIZE - 7, 0);

  // Version 2 alignment pattern at (18, 18)
  setAlignment(grid, 18, 18);

  // Timing patterns
  for (let i = 8; i < QR_SIZE - 8; i++) {
    grid[6][i] = i % 2 === 0 ? 1 : 0;
    grid[i][6] = i % 2 === 0 ? 1 : 0;
  }

  // Dark module
  grid[QR_SIZE - 8][8] = 1;

  // Fill remaining payload modules deterministically from payload string
  let seed = fnv1aHash(payload || 'deadbolttech.com.au/verify');
  for (let r = 0; r < QR_SIZE; r++) {
    for (let c = 0; c < QR_SIZE; c++) {
      if (grid[r][c] === null) {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        const bit = ((seed >>> 24) ^ ((r + c) % 2)) & 1;
        grid[r][c] = bit;
      }
    }
  }

  return grid.map((row) => row.map((cell) => cell === 1));
}
