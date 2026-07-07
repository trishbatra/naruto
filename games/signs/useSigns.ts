"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { loadHighScore, saveHighScore } from "@/games/shared/storage";
import {
  GAP_MS,
  LEAD_MS,
  SEALS,
  SHOW_MS,
  SIGNS_HS_KEY,
  checkPress,
  growSequence,
} from "./engine";
import type { Seal, SignsState, SignsStatus } from "./types";

/**
 * Headless "Weave the Signs" controller: idle → showing (playback) → input
 * (the player repeats) → back to showing with a longer sequence, or gameover on
 * a wrong press. Owns the playback timers; the UI only reacts to state.
 */
export function useSigns(): SignsState {
  const [status, setStatus] = useState<SignsStatus>("idle");
  const [sequence, setSequence] = useState<Seal[]>([]);
  const [showIndex, setShowIndex] = useState(-1);
  const [inputIndex, setInputIndex] = useState(0);
  const [flashId, setFlashId] = useState<string | null>(null);
  const [wrongId, setWrongId] = useState<string | null>(null);
  const [best, setBest] = useState(0);

  const seqRef = useRef<Seal[]>([]);
  const inputRef = useRef(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => setBest(loadHighScore(SIGNS_HS_KEY)), []);

  const clearTimers = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  // Play back the whole sequence seal-by-seal, then hand control to the player.
  const playback = useCallback((seq: Seal[]) => {
    clearTimers();
    setStatus("showing");
    setShowIndex(-1);
    setInputIndex(0);
    inputRef.current = 0;

    const step = SHOW_MS + GAP_MS;
    seq.forEach((_, i) => {
      timers.current.push(setTimeout(() => setShowIndex(i), LEAD_MS + i * step));
      timers.current.push(
        setTimeout(() => setShowIndex(-1), LEAD_MS + i * step + SHOW_MS)
      );
    });
    timers.current.push(
      setTimeout(() => setStatus("input"), LEAD_MS + seq.length * step)
    );
  }, [clearTimers]);

  const beginRound = useCallback((seq: Seal[]) => {
    seqRef.current = seq;
    setSequence(seq);
    playback(seq);
  }, [playback]);

  const start = useCallback(() => {
    if (status === "showing") return;
    setWrongId(null);
    setFlashId(null);
    beginRound(growSequence([]));
  }, [status, beginRound]);

  const press = useCallback((sealId: string) => {
    if (status !== "input") return;
    const seq = seqRef.current;
    const idx = inputRef.current;

    if (!checkPress(seq, idx, sealId)) {
      clearTimers();
      setWrongId(sealId);
      setBest(saveHighScore(SIGNS_HS_KEY, seq.length - 1));
      setStatus("gameover");
      return;
    }

    // Correct press.
    setFlashId(sealId);
    timers.current.push(setTimeout(() => setFlashId(null), 180));
    const next = idx + 1;
    inputRef.current = next;
    setInputIndex(next);

    if (next >= seq.length) {
      // Whole chain woven — grow it and replay after a short beat.
      timers.current.push(setTimeout(() => beginRound(growSequence(seq)), 520));
    }
  }, [status, clearTimers, beginRound]);

  const restart = useCallback(() => {
    clearTimers();
    seqRef.current = [];
    inputRef.current = 0;
    setSequence([]);
    setShowIndex(-1);
    setInputIndex(0);
    setFlashId(null);
    setWrongId(null);
    setStatus("idle");
  }, [clearTimers]);

  return {
    status,
    seals: SEALS,
    sequence,
    showIndex,
    inputIndex,
    round: sequence.length,
    flashId,
    wrongId,
    best,
    start,
    press,
    restart,
  };
}
