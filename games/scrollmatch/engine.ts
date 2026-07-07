import type { Cell, ElementType } from "./types";

export const SCROLLMATCH_HS_KEY = "scrollmatch_best_score";

export const ELEMENTS: ElementType[] = ["fire", "water", "earth", "lightning", "wind"];

export const DEFAULTS = {
  rows: 5,
  cols: 5,
  durationMs: 45000, // 45 seconds to score as high as possible
  targetScore: 120,
};

export const ELEMENT_METADATA: Record<ElementType, { kanji: string; color: string; bg: string }> = {
  fire: { kanji: "火", color: "#e2554a", bg: "rgba(226,85,74,0.15)" },
  water: { kanji: "水", color: "#4dc3ff", bg: "rgba(77,195,255,0.15)" },
  earth: { kanji: "土", color: "#c2a35a", bg: "rgba(194,163,90,0.15)" },
  lightning: { kanji: "雷", color: "#f2c94a", bg: "rgba(242,201,116,0.15)" },
  wind: { kanji: "風", color: "#5fd08a", bg: "rgba(95,208,138,0.15)" },
};

export function randomElement(): ElementType {
  return ELEMENTS[Math.floor(Math.random() * ELEMENTS.length)];
}

export function generateGrid(): Cell[][] {
  const grid: Cell[][] = [];
  for (let r = 0; r < DEFAULTS.rows; r++) {
    const row: Cell[] = [];
    for (let c = 0; c < DEFAULTS.cols; c++) {
      let type = randomElement();
      // Ensure no initial 3-in-a-row matches
      while (
        (r >= 2 && grid[r - 1][c].type === type && grid[r - 2][c].type === type) ||
        (c >= 2 && row[c - 1].type === type && row[c - 2].type === type)
      ) {
        type = randomElement();
      }
      row.push({
        id: `${r}-${c}-${Math.random().toString(36).substr(2, 4)}`,
        type,
        row: r,
        col: c,
      });
    }
    grid.push(row);
  }
  return grid;
}

export function isAdjacent(
  a: { row: number; col: number },
  b: { row: number; col: number }
): boolean {
  const dRow = Math.abs(a.row - b.row);
  const dCol = Math.abs(a.col - b.col);
  return (dRow === 1 && dCol === 0) || (dRow === 0 && dCol === 1);
}

// Find matches of 3 or more in rows/cols
export function checkMatches(grid: Cell[][]): { row: number; col: number }[] {
  const matched = new Set<string>();

  // Check horizontal
  for (let r = 0; r < DEFAULTS.rows; r++) {
    for (let c = 0; c < DEFAULTS.cols - 2; c++) {
      const type = grid[r][c].type;
      if (grid[r][c + 1].type === type && grid[r][c + 2].type === type) {
        matched.add(`${r},${c}`);
        matched.add(`${r},${c + 1}`);
        matched.add(`${r},${c + 2}`);
        // Expand match if longer
        let i = c + 3;
        while (i < DEFAULTS.cols && grid[r][i].type === type) {
          matched.add(`${r},${i}`);
          i++;
        }
      }
    }
  }

  // Check vertical
  for (let c = 0; c < DEFAULTS.cols; c++) {
    for (let r = 0; r < DEFAULTS.rows - 2; r++) {
      const type = grid[r][c].type;
      if (grid[r + 1][c].type === type && grid[r + 2][c].type === type) {
        matched.add(`${r},${c}`);
        matched.add(`${r + 1},${c}`);
        matched.add(`${r + 2},${c}`);
        // Expand match if longer
        let i = r + 3;
        while (i < DEFAULTS.rows && grid[i][c].type === type) {
          matched.add(`${i},${c}`);
          i++;
        }
      }
    }
  }

  return Array.from(matched).map((str) => {
    const [row, col] = str.split(",").map(Number);
    return { row, col };
  });
}
