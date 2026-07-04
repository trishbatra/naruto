"use client";

import { useRef, useState } from "react";
import { useRasengan } from "./RasenganProvider";

type Props = {
  children: React.ReactNode;
  /** Runs AFTER the rasengan hits the button. */
  onAction?: () => void;
  className?: string;
  ariaLabel?: string;
};

/**
 * A button that doesn't just click — a rasengan flies in from off-screen,
 * smashes into it, the button shakes, and THEN the action fires.
 */
export default function RasenganButton({
  children,
  onAction,
  className = "",
  ariaLabel,
}: Props) {
  const ref = useRef<HTMLButtonElement>(null);
  const [incoming, setIncoming] = useState(false);
  const { launchAt } = useRasengan();

  const handleClick = () => {
    if (incoming || !ref.current) return;
    setIncoming(true);
    const el = ref.current;
    launchAt(el, () => {
      el.classList.remove("hit-shake");
      // restart the shake animation reliably
      void el.offsetWidth;
      el.classList.add("hit-shake");
      onAction?.();
      window.setTimeout(() => {
        el.classList.remove("hit-shake");
        setIncoming(false);
      }, 450);
    });
  };

  return (
    <button
      ref={ref}
      type="button"
      data-rasengan-target
      aria-label={ariaLabel}
      onClick={handleClick}
      className={className}
    >
      {children}
    </button>
  );
}
