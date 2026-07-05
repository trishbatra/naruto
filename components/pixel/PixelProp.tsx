import { PROPS } from "./props";

/** Renders a pixel prop (ramen bowl, dango, …) with a gentle idle bob. */
export default function PixelProp({
  id,
  scale = 4,
  className = "",
}: {
  id: string;
  scale?: number;
  className?: string;
}) {
  const p = PROPS[id];
  if (!p) return null;
  return (
    <svg
      width={p.w * scale}
      height={p.h * scale}
      viewBox={`0 0 ${p.w} ${p.h}`}
      shapeRendering="crispEdges"
      className={`px-prop ${className}`}
      style={{ overflow: "visible", animation: "prop-bob 1.6s ease-in-out infinite" }}
      aria-hidden
    >
      {p.rects.map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={r.w} height={r.h} fill={r.c} />
      ))}
    </svg>
  );
}
