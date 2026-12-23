import { useEffect } from "react";

export default function usePointerMotion() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let activeCard = null;
    let frameId = 0;
    let pointerX = 0;
    let pointerY = 0;

    const resetCard = () => {
      cancelAnimationFrame(frameId);
      frameId = 0;
      if (!activeCard) return;
      activeCard.style.removeProperty("--tilt-x");
      activeCard.style.removeProperty("--tilt-y");
      activeCard = null;
    };

    const paint = () => {
      frameId = 0;
      if (!activeCard?.isConnected) return;
      const rect = activeCard.getBoundingClientRect();
      const x = Math.max(0, Math.min(rect.width, pointerX - rect.left));
      const y = Math.max(0, Math.min(rect.height, pointerY - rect.top));
      activeCard.style.setProperty("--mx", `${x}px`);
      activeCard.style.setProperty("--my", `${y}px`);
      if (activeCard.matches(".portfolio-card")) {
        activeCard.style.setProperty(
          "--tilt-x",
          `${(0.5 - y / Math.max(rect.height, 1)) * 5}deg`,
        );
        activeCard.style.setProperty(
          "--tilt-y",
          `${(x / Math.max(rect.width, 1) - 0.5) * 5}deg`,
        );
      }
    };

    const onPointerMove = (event) => {
      if (motion.matches || !pointer.matches || event.pointerType === "touch")
        return;
      const card = event.target.closest?.(".nested-frame, .skill-card");
      if (card !== activeCard) {
        resetCard();
        activeCard = card;
      }
      if (!activeCard) return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!frameId) frameId = requestAnimationFrame(paint);
    };

    const onPointerOut = (event) => {
      if (activeCard && !activeCard.contains(event.relatedTarget)) resetCard();
    };

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerout", onPointerOut, { passive: true });
    window.addEventListener("blur", resetCard);
    motion.addEventListener("change", resetCard);
    pointer.addEventListener("change", resetCard);
    return () => {
      resetCard();
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerout", onPointerOut);
      window.removeEventListener("blur", resetCard);
      motion.removeEventListener("change", resetCard);
      pointer.removeEventListener("change", resetCard);
    };
  }, []);
}
