"use client";

import { useEffect, useRef, useState } from "react";
import { playFizzle, playSealTick } from "../rasengan/sound";

// drop easily-confused glyphs (I/O/0/1) so the random seals stay readable
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ";
const norm = (s: string) => s.toLowerCase();

function randomSeq(len: number) {
  let s = "";
  for (let i = 0; i < len; i++) s += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
  return s;
}

/**
 * Cast a jutsu under pressure: a random seal sequence flashes on screen and you
 * must TYPE it fast before the chakra timer empties. Finish in time → the jutsu
 * fires. Run out → it fizzles and a fresh sequence is dealt.
 */
export default function SealTyper({
  accent = "#ef7d1a",
  length = 8,
  onComplete,
}: {
  accent?: string;
  length?: number;
  onComplete: () => void;
}) {
  // fresh random sequence per attempt (mounts only after the user clicks cast,
  // so Math.random here never runs during SSR)
  const [seq, setSeq] = useState(() => randomSeq(length));
  const target = norm(seq);
  const limit = Math.min(9000, Math.max(4000, length * 750));

  const [typed, setTyped] = useState("");
  const [status, setStatus] = useState<"typing" | "success" | "failed">("typing");
  const [ratio, setRatio] = useState(1);
  const [attempt, setAttempt] = useState(0);

  const statusRef = useRef(status);
  statusRef.current = status;
  const inputRef = useRef<HTMLInputElement>(null);
  const matchedRef = useRef(0);

  // smooth countdown — restarts on each attempt
  useEffect(() => {
    if (status !== "typing") return;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const left = Math.max(0, 1 - (now - start) / limit);
      setRatio(left);
      if (left <= 0) {
        playFizzle();
        setStatus("failed");
        return;
      }
      if (statusRef.current !== "typing") return;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    inputRef.current?.focus();
    return () => cancelAnimationFrame(raf);
  }, [attempt, limit, status]);

  const onChange = (v: string) => {
    if (statusRef.current !== "typing") return;
    const n = norm(v).replace(/[^a-z]/g, ""); // seals are letters only
    setTyped(n);
    let m = 0;
    while (m < n.length && m < target.length && n[m] === target[m]) m++;
    if (m > matchedRef.current) playSealTick(m);
    matchedRef.current = m;
    if (n === target) {
      setStatus("success");
      onComplete();
    }
  };

  const retry = () => {
    setSeq(randomSeq(length));
    setTyped("");
    matchedRef.current = 0;
    setRatio(1);
    setStatus("typing");
    setAttempt((a) => a + 1);
  };

  const n = norm(typed);
  let matched = 0;
  while (matched < n.length && matched < target.length && n[matched] === target[matched]) matched++;
  const isError = n.length > matched;
  const secs = (ratio * limit) / 1000;

  return (
    <div className="mt-4 rounded border bg-black/40 p-4" style={{ borderColor: `${accent}55` }}>
      <div className="flex items-center justify-between">
        <span className="text-[9px] uppercase tracking-[0.3em] text-foreground/45">
          {status === "failed"
            ? "Chakra dispersed"
            : status === "success"
            ? "Jutsu released"
            : "Weave the seals — type fast!"}
        </span>
        <span
          className="font-mono text-[11px] tabular-nums"
          style={{ color: secs < 1.5 ? "#ff5a4d" : accent }}
        >
          {secs.toFixed(1)}s
        </span>
      </div>

      {/* the random seal sequence to type */}
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {seq.split("").map((ch, i) => {
          const done = i < matched;
          const cursor = i === matched && status === "typing";
          return (
            <span
              key={i}
              className="font-mono grid h-9 w-8 place-items-center rounded-sm border text-lg font-bold transition-all"
              style={{
                borderColor: done ? accent : cursor && isError ? "#ff5a4d" : "rgba(122,106,72,0.35)",
                background: done ? accent : "rgba(0,0,0,0.3)",
                color: done ? "#100c06" : cursor ? (isError ? "#ff5a4d" : accent) : "rgba(239,230,212,0.5)",
                boxShadow: cursor ? `0 0 10px ${isError ? "#ff5a4d" : accent}` : "none",
              }}
            >
              {ch}
            </span>
          );
        })}
      </div>

      {/* timer bar */}
      <div className="mt-3 h-1 w-full overflow-hidden rounded bg-white/10">
        <div
          className="h-full rounded"
          style={{ width: `${ratio * 100}%`, background: secs < 1.5 ? "#ff5a4d" : accent }}
        />
      </div>

      {status === "failed" ? (
        <button
          type="button"
          onClick={retry}
          className="mt-3 w-full rounded border py-2 text-xs font-semibold uppercase tracking-[0.25em] transition-colors"
          style={{ borderColor: `${accent}88`, color: accent, background: `${accent}14` }}
        >
          ↻ Focus your chakra — new seals
        </button>
      ) : (
        <>
          <input
            ref={inputRef}
            value={typed}
            onChange={(e) => onChange(e.target.value)}
            autoFocus
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="characters"
            disabled={status !== "typing"}
            placeholder="type the seals…"
            className="mt-3 w-full rounded border border-gold-dim/30 bg-ink px-3 py-2 text-center text-sm uppercase tracking-[0.3em] text-foreground placeholder-foreground/30 outline-none focus:border-vermillion-bright"
            style={isError ? { borderColor: "#ff5a4d" } : undefined}
          />
          <p className="mt-2 text-center text-[9px] uppercase tracking-[0.25em] text-foreground/30">
            type the sequence before the chakra runs out
          </p>
        </>
      )}
    </div>
  );
}
