"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { loadHighScore, saveHighScore } from "@/games/shared/storage";
import {
  checkMatches,
  DEFAULTS,
  generateGrid,
  isAdjacent,
  randomElement,
  SCROLLMATCH_HS_KEY,
} from "./engine";
import type { Cell, ScrollMatchState, ScrollMatchStatus } from "./types";

export function useScrollMatch(): ScrollMatchState {
  const [status, setStatus] = useState<ScrollMatchStatus>("idle");
  const [grid, setGrid] = useState<Cell[][]>([]);
  const [selectedCell, setSelectedCell] = useState<{ row: number; col: number } | null>(null);
  const [score, setScore] = useState(0);
  const [timeLeftMs, setTimeLeftMs] = useState(DEFAULTS.durationMs);
  const [best, setBest] = useState(0);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const currentScoreRef = useRef(0);

  useEffect(() => {
    setBest(loadHighScore(SCROLLMATCH_HS_KEY));
  }, []);

  const clearTimers = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const restart = useCallback(() => {
    clearTimers();
    setGrid([]);
    setSelectedCell(null);
    setScore(0);
    currentScoreRef.current = 0;
    setTimeLeftMs(DEFAULTS.durationMs);
    setStatus("idle");
  }, [clearTimers]);

  const startTimer = useCallback(() => {
    timerRef.current = setInterval(() => {
      setTimeLeftMs((prev) => {
        const next = prev - 1000;
        if (next <= 0) {
          clearTimers();
          setStatus((currentStatus) => {
            const finalScore = currentScoreRef.current;
            if (finalScore >= DEFAULTS.targetScore) {
              setBest(saveHighScore(SCROLLMATCH_HS_KEY, finalScore));
              return "won";
            }
            return "lost";
          });
          return 0;
        }
        return next;
      });
    }, 1000);
  }, [clearTimers]);

  const start = useCallback(() => {
    clearTimers();
    setGrid(generateGrid());
    setSelectedCell(null);
    setScore(0);
    currentScoreRef.current = 0;
    setTimeLeftMs(DEFAULTS.durationMs);
    setStatus("playing");
    startTimer();
  }, [clearTimers, startTimer]);

  // Handle cascade matching: slide down empty spots, spawn new items, search matches again
  const resolveBoard = useCallback((currentGrid: Cell[][]): { grid: Cell[][]; scoreGained: number } => {
    let tempGrid = currentGrid.map((row) => row.map((cell) => ({ ...cell })));
    let totalGained = 0;
    let iterations = 0;

    while (iterations < 10) { // Safety cap to avoid infinite loops
      const matches = checkMatches(tempGrid);
      if (matches.length === 0) break;

      totalGained += matches.length * 10;

      // 1. Mark matched positions by changing type to empty (null or temporary)
      const matchedMap = new Set<string>();
      matches.forEach((m) => matchedMap.add(`${m.row},${m.col}`));

      // 2. Fall-down logic per column
      for (let c = 0; c < DEFAULTS.cols; c++) {
        // Collect all non-matched cells in this column from bottom to top
        const survivingCells: Cell[] = [];
        for (let r = DEFAULTS.rows - 1; r >= 0; r--) {
          if (!matchedMap.has(`${r},${c}`)) {
            survivingCells.push(tempGrid[r][c]);
          }
        }

        // Reconstruct column from bottom to top
        const newCol: Cell[] = [];
        // Fill from bottom with surviving cells
        for (let i = 0; i < survivingCells.length; i++) {
          const r = DEFAULTS.rows - 1 - i;
          const oldCell = survivingCells[i];
          newCol.unshift({
            ...oldCell,
            row: r,
            col: c,
          });
        }
        // Fill remaining top spots with new random cells
        const survivingCount = survivingCells.length;
        for (let r = DEFAULTS.rows - 1 - survivingCount; r >= 0; r--) {
          newCol.unshift({
            id: `${r}-${c}-${Math.random().toString(36).substr(2, 4)}`,
            type: randomElement(),
            row: r,
            col: c,
          });
        }

        // Write back to tempGrid
        for (let r = 0; r < DEFAULTS.rows; r++) {
          tempGrid[r][c] = newCol[r];
        }
      }
      iterations++;
    }

    return { grid: tempGrid, scoreGained: totalGained };
  }, []);

  const selectCell = useCallback(
    (row: number, col: number) => {
      if (status !== "playing") return;

      if (!selectedCell) {
        setSelectedCell({ row, col });
        return;
      }

      // Check adjacency
      if (isAdjacent(selectedCell, { row, col })) {
        // Swap cells in grid
        const newGrid = grid.map((r) => r.map((c) => ({ ...c })));
        const cellA = newGrid[selectedCell.row][selectedCell.col];
        const cellB = newGrid[row][col];

        // Swap their types and IDs
        const tempType = cellA.type;
        cellA.type = cellB.type;
        cellB.type = tempType;

        const tempId = cellA.id;
        cellA.id = cellB.id;
        cellB.id = tempId;

        // Verify matches
        const matches = checkMatches(newGrid);
        if (matches.length > 0) {
          // Resolve board cascades
          const { grid: finalGrid, scoreGained } = resolveBoard(newGrid);
          setGrid(finalGrid);
          setScore((prev) => {
            const next = prev + scoreGained;
            currentScoreRef.current = next;
            return next;
          });
        } else {
          // Swap back (do nothing / don't apply the swap)
        }
        setSelectedCell(null);
      } else {
        // Just select the new cell instead
        setSelectedCell({ row, col });
      }
    },
    [status, grid, selectedCell, resolveBoard]
  );

  return {
    status,
    grid,
    selectedCell,
    score,
    targetScore: DEFAULTS.targetScore,
    timeLeftMs,
    durationMs: DEFAULTS.durationMs,
    best,
    start,
    selectCell,
    restart,
  };
}
