import { useEffect, useRef } from "react";

export default function Backdrop({
  enabled,
  reduced,
}: {
  enabled: boolean;
  reduced: boolean;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const c = canvas.current,
      el = layer.current;
    if (!c || !el) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    let w = 0,
      h = 0,
      frame = 0,
      mx = -1000,
      my = -1000,
      last = 0,
      scroll = 0,
      target = 0;
    const animate = enabled && !reduced;
    const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
    function draw(t = 0) {
      if (!ctx || !el) return;
      scroll += (target - scroll) * 0.08;
      el.style.setProperty("--glow-y", scroll * 28 + "vh");
      el.style.setProperty("--glow-x", scroll * 19 + "vw");
      ctx.clearRect(0, 0, w, h);
      const gap = w < 768 ? 58 : 38;
      for (let y = gap / 2; y < h; y += gap)
        for (let x = gap / 2; x < w; x += gap) {
          const d = Math.hypot(x - mx, y - my),
            p = animate && fine ? Math.max(0, 1 - d / 155) : 0;
          const wave = animate
            ? Math.sin(t * 0.00055 + x * 0.012 + y * 0.018)
            : 0;
          const dx = p * (x - mx) * 0.09,
            dy = p * (y - my) * 0.09;
          ctx.fillStyle =
            p > 0.04
              ? "rgba(213,255,0," + (0.13 + p * 0.46) + ")"
              : "rgba(187,195,200," + (0.1 + wave * 0.04) + ")";
          ctx.beginPath();
          ctx.arc(x + dx, y + dy, 0.75 + p * 1.1, 0, Math.PI * 2);
          ctx.fill();
          if ((Math.round(x / gap) + Math.round(y / gap) * 3) % 19 === 0) {
            ctx.fillStyle = "rgba(185,193,199,.12)";
            ctx.fillRect(x - 3, y, 6, 1);
            ctx.fillRect(x, y - 3, 1, 6);
          }
        }
      for (let i = 0; i < (w < 768 ? 4 : 9); i++) {
        const a = i * 1.7;
        const phase = animate ? t * 0.0003 + a : a;
        const x = w * (i % 2 ? 0.92 : 0.07) + Math.sin(phase) * 18,
          y = ((i * 0.137) % 1) * h + Math.cos(phase) * 25;
        ctx.strokeStyle =
          "rgba(213,255,0," + (0.08 + 0.1 * (1 + Math.sin(phase)) * 0.5) + ")";
        ctx.beginPath();
        ctx.moveTo(x - 5, y);
        ctx.lineTo(x + 5, y);
        ctx.moveTo(x, y - 5);
        ctx.lineTo(x, y + 5);
        ctx.stroke();
      }
    }
    function resize() {
      if (!c || !ctx) return;
      w = innerWidth;
      h = innerHeight;
      const d = Math.min(devicePixelRatio || 1, 2);
      c.width = w * d;
      c.height = h * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
      draw();
    }
    function tick(t: number) {
      if (t - last > 32) {
        draw(t);
        last = t;
      }
      frame = requestAnimationFrame(tick);
    }
    function visibility() {
      cancelAnimationFrame(frame);
      if (animate && !document.hidden) frame = requestAnimationFrame(tick);
    }
    function move(e: PointerEvent) {
      mx = e.clientX;
      my = e.clientY;
      if (animate && fine && el)
        el.style.setProperty(
          "--beam",
          "translate3d(" + mx + "px," + my + "px,0)",
        );
    }
    function leave() {
      mx = my = -1000;
      el?.style.removeProperty("--beam");
    }
    function onScroll() {
      target =
        window.scrollY /
        Math.max(1, document.documentElement.scrollHeight - innerHeight);
    }
    resize();
    onScroll();
    visibility();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [enabled, reduced]);
  return (
    <div className="backdrop-canvas" ref={layer} aria-hidden="true">
      <div className="glow-orbs" />
      {enabled && !reduced && <div className="beam" />}
      <canvas ref={canvas} />
      <div className="grain" />
    </div>
  );
}
