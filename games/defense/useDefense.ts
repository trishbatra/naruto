"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { loadHighScore, saveHighScore } from "@/games/shared/storage";
import { COSTS, DEFAULTS, DEFENSE_HS_KEY } from "./engine";
import type { Enemy, DefenseUnit, DefenseState, DefenseStatus, EnemyType } from "./types";

export function useDefense(): DefenseState {
  const [status, setStatus] = useState<DefenseStatus>("idle");
  const [gateHp, setGateHp] = useState(DEFAULTS.maxGateHp);
  const [energy, setEnergy] = useState(30); // Start with 30 energy
  const [enemies, setEnemies] = useState<Enemy[]>([]);
  const [units, setUnits] = useState<DefenseUnit[]>([]);
  const [timeLeftMs, setTimeLeftMs] = useState(DEFAULTS.durationMs);
  const [best, setBest] = useState(0);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const gateHpRef = useRef(DEFAULTS.maxGateHp);
  const timeLeftRef = useRef(DEFAULTS.durationMs);
  const enemyIdSeq = useRef(0);
  const unitIdSeq = useRef(0);

  useEffect(() => {
    setBest(loadHighScore(DEFENSE_HS_KEY));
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
    setGateHp(DEFAULTS.maxGateHp);
    gateHpRef.current = DEFAULTS.maxGateHp;
    setEnergy(30);
    setEnemies([]);
    setUnits([]);
    setTimeLeftMs(DEFAULTS.durationMs);
    timeLeftRef.current = DEFAULTS.durationMs;
    setStatus("idle");
  }, [clearTimers]);

  const runDefenseLoop = useCallback(() => {
    clearTimers();
    setStatus("playing");
    setGateHp(DEFAULTS.maxGateHp);
    gateHpRef.current = DEFAULTS.maxGateHp;
    setEnergy(30);
    setEnemies([]);
    setUnits([]);
    setTimeLeftMs(DEFAULTS.durationMs);
    timeLeftRef.current = DEFAULTS.durationMs;

    let timeElapsed = 0;

    timerRef.current = setInterval(() => {
      timeElapsed += DEFAULTS.tickMs;

      // 1. Time ticking
      timeLeftRef.current -= DEFAULTS.tickMs;
      setTimeLeftMs(timeLeftRef.current);

      if (timeLeftRef.current <= 0) {
        clearTimers();
        setStatus("won");
        setBest(saveHighScore(DEFENSE_HS_KEY, gateHpRef.current));
        return;
      }

      // 2. Energy regeneration
      setEnergy((prev) => Math.min(100, prev + DEFAULTS.energyRegen));

      // 3. Move and process enemies / units
      setUnits((currentUnits) => {
        let updatedUnits = currentUnits.map((u) => ({ ...u }));

        setEnemies((currentEnemies) => {
          let updatedEnemies = currentEnemies.map((e) => ({ ...e }));
          let gateHitDamage = 0;

          // Process combat
          updatedEnemies = updatedEnemies.map((e) => {
            // Find if there is a Toad unit in front of the enemy in the same lane
            // Toad units are placed at x = 25. Enemy walks from 100 to 0.
            // If enemy reaches x <= 26 and toad is alive at x = 25, block enemy.
            const blockingToad = updatedUnits.find(
              (u) => u.lane === e.lane && u.type === "toad" && u.hp > 0 && Math.abs(e.x - u.x) <= 3
            );

            if (blockingToad) {
              // Duel Toad and Enemy
              blockingToad.hp -= 2.5; // Enemy damages toad
              e.hp -= 5; // Toad damages enemy
              return e; // Keep position (blocked)
            }

            // Check trap collision
            const activeTrap = updatedUnits.find(
              (u) => u.lane === e.lane && u.type === "trap" && u.hp > 0 && Math.abs(e.x - u.x) <= 3
            );

            if (activeTrap) {
              // Trigger Trap detonation
              activeTrap.hp = 0; // Destroy trap
              e.hp -= 40; // Deal heavy tag explosion damage
              return e;
            }

            // Normal movement
            const nextX = e.x - e.speed;
            return { ...e, x: nextX };
          });

          // Check for gate collisions
          updatedEnemies = updatedEnemies.filter((e) => {
            if (e.x <= 0) {
              // Deals damage to Leaf gate based on type
              gateHitDamage += e.type === "boss" ? 30 : e.type === "summon" ? 15 : 10;
              return false;
            }
            return e.hp > 0;
          });

          // Apply gate damage
          if (gateHitDamage > 0) {
            const nextHp = Math.max(0, gateHpRef.current - gateHitDamage);
            gateHpRef.current = nextHp;
            setGateHp(nextHp);

            if (nextHp <= 0) {
              clearTimers();
              setStatus("lost");
            }
          }

          // 4. Random enemy spawn
          // Difficulty scales up over time
          const scaleMultiplier = 1 + (timeElapsed / DEFAULTS.durationMs) * 0.8;
          if (Math.random() < DEFAULTS.enemySpawnRate * scaleMultiplier) {
            const l = Math.floor(Math.random() * 3);
            const roll = Math.random();
            let type: EnemyType = "ninja";
            let maxHp = 30;
            let speed = 1.2;

            if (roll < 0.2) {
              type = "boss";
              maxHp = 100;
              speed = 0.5;
            } else if (roll < 0.5) {
              type = "summon";
              maxHp = 20;
              speed = 2.2;
            }

            enemyIdSeq.current += 1;
            updatedEnemies.push({
              id: `e-${enemyIdSeq.current}`,
              lane: l,
              x: 100,
              hp: maxHp,
              maxHp,
              speed,
              type,
            });
          }

          return updatedEnemies;
        });

        // Filter out destroyed units (hp <= 0)
        return updatedUnits.filter((u) => u.hp > 0);
      });
    }, DEFAULTS.tickMs);
  }, [clearTimers]);

  const start = useCallback(() => {
    runDefenseLoop();
  }, [runDefenseLoop]);

  const summonToad = useCallback(
    (lane: number) => {
      if (status !== "playing" || energy < COSTS.toad) return;
      setEnergy((prev) => prev - COSTS.toad);
      unitIdSeq.current += 1;
      setUnits((prev) => [
        ...prev,
        {
          id: `u-${unitIdSeq.current}`,
          lane,
          x: 25, // Placed near gate
          hp: 60,
          maxHp: 60,
          type: "toad",
        },
      ]);
    },
    [status, energy]
  );

  const placeTrap = useCallback(
    (lane: number) => {
      if (status !== "playing" || energy < COSTS.trap) return;
      setEnergy((prev) => prev - COSTS.trap);
      unitIdSeq.current += 1;
      setUnits((prev) => [
        ...prev,
        {
          id: `u-${unitIdSeq.current}`,
          lane,
          x: 55, // Placed midway
          hp: 1,
          maxHp: 1,
          type: "trap",
        },
      ]);
    },
    [status, energy]
  );

  const windVortex = useCallback(
    (lane: number) => {
      if (status !== "playing" || energy < COSTS.vortex) return;
      setEnergy((prev) => prev - COSTS.vortex);
      setEnemies((prev) =>
        prev.map((e) => {
          if (e.lane === lane) {
            // Blow back towards 100
            return { ...e, x: Math.min(100, e.x + 35) };
          }
          return e;
        })
      );
    },
    [status, energy]
  );

  return {
    status,
    gateHp,
    energy,
    enemies,
    units,
    timeLeftMs,
    durationMs: DEFAULTS.durationMs,
    best,
    start,
    summonToad,
    placeTrap,
    windVortex,
    restart,
  };
}
