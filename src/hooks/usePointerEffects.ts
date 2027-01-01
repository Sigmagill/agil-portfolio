import { useEffect } from "react";

export function usePointerEffects(reduced: boolean) {
  useEffect(() => {
    if (reduced) return;
    const fine = matchMedia("(hover:hover) and (pointer:fine)");
    const selector = ".project-card,.view-work,.social,.more,.footer-brand";
    let current: HTMLElement | null = null;
    function reset() {
      if (!current) return;
      current.removeAttribute("data-tracking");
      for (const name of [
        "--px",
        "--py",
        "--tilt-x",
        "--tilt-y",
        "--pull-x",
        "--pull-y",
      ])
        current.style.removeProperty(name);
      current = null;
    }
    function move(event: PointerEvent) {
      if (!fine.matches || event.pointerType !== "mouse") return reset();
      const target = (event.target as Element).closest<HTMLElement>(selector);
      if (current !== target) {
        reset();
        current = target;
      }
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const x = event.clientX - rect.left,
        y = event.clientY - rect.top;
      const u = x / rect.width - 0.5,
        v = y / rect.height - 0.5;
      target.dataset.tracking = "true";
      target.style.setProperty("--px", x + "px");
      target.style.setProperty("--py", y + "px");
      if (target.matches(".project-card")) {
        target.style.setProperty("--tilt-x", -v * 5 + "deg");
        target.style.setProperty("--tilt-y", u * 6 + "deg");
      } else if (!target.matches(".footer-brand")) {
        target.style.setProperty("--pull-x", u * 11 + "px");
        target.style.setProperty("--pull-y", v * 8 + "px");
      }
    }
    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    window.addEventListener("scroll", reset, { passive: true });
    return () => {
      reset();
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", reset);
      window.removeEventListener("scroll", reset);
    };
  }, [reduced]);
}
