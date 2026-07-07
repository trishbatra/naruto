"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { loadHighScore, saveHighScore } from "@/games/shared/storage";
import { DEFAULTS, WALLRUN_HS_KEY } from "./engine";
import type { Obstacle, ScrollItem, WallRunState, WallRunStatus } from "./types";

export function useWallRun(): WallRunState {
  const [status, setStatus] = useState<WallRunStatus>("idle");
  const [lane, setLane] = useState<"left" | "right">("left");
  const [obstacles, setObstacles] = useState<Obstacle[]>([]);
  const [scrolls, setScrolls] = useState<ScrollItem[]>([]);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(DEFAULTS.maxLives);
  const [boostProgress, setBoostProgress] = useState(0);
  const [isBoosting, setIsBoosting] = useState(false);
  const [best, setBest] = useState(0);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const boostTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  
  // Ref variables to avoid closure stale values in setInterval
  const laneRef = useRef<"left" | "right">("left");
  const boostingRef = useRef(false);
  const livesRef = useRef(DEFAULTS.maxLives);
  const scoreRef = useRef(0);
  const lastSpawnRef = useRef(0);

  useEffect(() => {
    setBest(loadHighScore(WALLRUN_HS_KEY));
  }, []);

  const clearTimers = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (boostTimeoutRef.current) clearTimeout(boostTimeoutRef.current);
    timerRef.current = null;
    boostTimeoutRef.current = null;
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const restart = useCallback(() => {
    clearTimers();
    setLane("left");
    laneRef.current = "left";
    setObstacles([]);
    setScrolls([]);
    setScore(0);
    scoreRef.current = 0;
    setLives(DEFAULTS.maxLives);
    livesRef.current = DEFAULTS.maxLives;
    setBoostProgress(0);
    setIsBoosting(false);
    boostingRef.current = false;
    lastSpawnRef.current = 0;
    setStatus("idle");
  }, [clearTimers]);

  const jump = useCallback(() => {
    if (status !== "playing") return;
    setLane((prev) => {
      const next = prev === "left" ? "right" : "left";
      laneRef.current = next;
      return next;
    });
  }, [status]);

  const runGameLoop = useCallback(() => {
    clearTimers();
    setStatus("playing");
    setLane("left");
    laneRef.current = "left";
    setObstacles([]);
    setScrolls([]);
    setScore(0);
    scoreRef.current = 0;
    setLives(DEFAULTS.maxLives);
    livesRef.current = DEFAULTS.maxLives;
    setBoostProgress(0);
    setIsBoosting(false);
    boostingRef.current = false;

    let distance = 0;
    let currentSpeed = DEFAULTS.obstacleSpeed;

    timerRef.current = setInterval(() => {
      // 1. Increment distance score
      distance += 1;
      scoreRef.current = distance;
      setScore(distance);

      // Increase speed slightly over time
      currentSpeed = DEFAULTS.obstacleSpeed + Math.floor(distance / 200) * 0.4;

      // 2. Move obstacles and scrolls down
      setObstacles((prev) => {
        let hitDetected = false;
        const moved = prev
          .map((o) => ({ ...o, y: o.y + currentSpeed }))
          .filter((o) => {
            // Check collision with player
            // Player is positioned at y = 90
            const inYRange = o.y >= 84 && o.y <= 92;
            const inSameLane = o.lane === laneRef.current;
            if (inYRange && inSameLane) {
              if (!boostingRef.current) {
                hitDetected = true;
              }
              return false; // Remove obstacle after hitting
            }
            return o.y < 100; // Filter out off-screen
          });

        if (hitDetected) {
          livesRef.current -= 1;
          setLives(livesRef.current);
          if (livesRef.current <= 0) {
            clearTimers();
            setStatus("gameover");
            setBest(saveHighScore(WALLRUN_HS_KEY, scoreRef.current));
          }
        }
        return moved;
      });

      setScrolls((prev) => {
        let scrollPicked = false;
        const moved = prev
          .map((s) => ({ ...s, y: s.y + currentSpeed }))
          .filter((s) => {
            const inYRange = s.y >= 84 && s.y <= 92;
            const inSameLane = s.lane === laneRef.current;
            if (inYRange && inSameLane) {
              scrollPicked = true;
              return false;
            }
            return s.y < 100;
          });

        if (scrollPicked) {
          setBoostProgress((prog) => {
            if (boostingRef.current) return prog; // No progress during active boost
            const next = Math.min(100, prog + 25);
            if (next >= 100) {
              // Activate invincibility / speed boost
              setIsBoosting(true);
              boostingRef.current = true;
              
              boostTimeoutRef.current = setTimeout(() => {
                setIsBoosting(false);
                boostingRef.current = false;
                setBoostProgress(0);
              }, 4000); // 4 seconds boost
            }
            return next;
          });
        }
        return moved;
      });

      // 3. Random Spawning
      // Prevent spawning overlapping elements in the same tick
      const timeSinceLastSpawn = distance - lastSpawnRef.current;
      if (timeSinceLastSpawn > 18) {
        if (Math.random() < DEFAULTS.spawnRate) {
          const l = Math.random() < 0.5 ? "left" : "right";
          const types: ("branch" | "bomb" | "kunai")[] = ["branch", "bomb", "kunai"];
          const t = types[Math.floor(Math.random() * types.length)];
          setObstacles((prev) => [
            ...prev,
            { id: `o-${distance}`, lane: l, y: 0, type: t },
          ]);
          lastSpawnRef.current = distance;
        } else if (Math.random() < DEFAULTS.scrollSpawnRate) {
          const l = Math.random() < 0.5 ? "left" : "right";
          setScrolls((prev) => [...prev, { id: `s-${distance}`, lane: l, y: 0 }]);
          lastSpawnRef.current = distance;
        }
      }
    }, DEFAULTS.tickMs);
  }, [clearTimers]);

  const start = useCallback(() => {
    runGameLoop();
  }, [runGameLoop]);

  return {
    status,
    lane,
    obstacles,
    scrolls,
    score,
    lives,
    boostProgress,
    isBoosting,
    best,
    start,
    jump,
    restart,
  };
}
