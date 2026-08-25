"use client";

import { useEffect } from "react";

/**
 * Writes --spot-x / --spot-y (px, relative to the card) onto whichever
 * .spotlight-card the pointer is over. The visible glow/fade itself is pure
 * CSS (see .spotlight-card in globals.css) — this only feeds it a position.
 * Fine-pointer only: touch has no continuous hover to track.
 */
export default function CardSpotlight() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let frame = 0;

    function handlePointerMove(e: PointerEvent) {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const card = (e.target as HTMLElement).closest<HTMLElement>(".spotlight-card");
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
        card.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
      });
    }

    document.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", handlePointerMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
