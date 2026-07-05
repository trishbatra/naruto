"use client";

import { useState } from "react";
import PixelNinja from "../pixel/PixelNinja";
import PixelProp from "../pixel/PixelProp";
import PixelStyles from "../pixel/PixelStyles";
import { Bubble, Heart, MangaKeyframes } from "./manga";
import { CustomParade } from "./store";

/**
 * The user's summoned parade, marching across the bottom of every page in place
 * of the default village-life sprites. One scene crosses fully, exits, then the
 * next enters a beat behind. Hover/tap any character to halt the group and hear
 * their line. Props (ramen bowls, music notes, …) march alongside them.
 */
export default function CustomAmbientParade({ parade }: { parade: CustomParade }) {
  const scenes = parade.scenes;
  const [i, setI] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);

  const scene = scenes[i % scenes.length];
  const stopped = hovered !== null;
  const ltr = i % 2 === 0;
  const dur = Math.min(13, Math.max(7, 5 + scene.actors.length * 1.8));

  const onCross = (e: React.AnimationEvent) => {
    if (e.target !== e.currentTarget) return; // ignore bubbling sprite loops
    window.setTimeout(() => {
      setHovered(null);
      setI((n) => (n + 1) % scenes.length);
    }, 800);
  };

  return (
    <div
      className="parade pointer-events-none fixed inset-x-0 bottom-0 z-20 h-48 overflow-x-clip overflow-y-visible"
      aria-hidden
    >
      <PixelStyles />
      <MangaKeyframes />
      <style>{`
        @media (prefers-reduced-motion: reduce) { .parade { display: none; } }
      `}</style>

      <div
        key={i}
        className="pointer-events-auto absolute bottom-1 left-0"
        style={{
          animation: `${ltr ? "parade-ltr" : "parade-rtl"} ${dur}s linear both`,
          animationPlayState: stopped ? "paused" : "running",
          willChange: "transform",
        }}
        onAnimationEnd={onCross}
        onMouseLeave={() => setHovered(null)}
      >
        <div className="flex items-end gap-5">
          {scene.actors.map((actor, idx) => {
            const isHovered = hovered === idx;
            return (
              <span
                key={idx}
                className="relative inline-flex cursor-pointer items-end gap-1"
                onMouseEnter={() => setHovered(idx)}
                onClick={() => setHovered(isHovered ? null : idx)}
              >
                <span className="relative inline-block">
                  <PixelNinja
                    id={actor.charId}
                    scale={4}
                    anim={actor.anim}
                    active={isHovered}
                    name={actor.name}
                    team={actor.team}
                    village={actor.village}
                  />
                  {actor.heart && <Heart />}
                  {isHovered && actor.line && <Bubble text={actor.line} />}
                </span>
                {actor.prop && <PixelProp id={actor.prop} scale={3.4} />}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
