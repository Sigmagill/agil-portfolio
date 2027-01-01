import { useEffect, useRef, useState } from "react";
import { activeNavigation } from "../data/portfolio";

export default function Navbar({ onCommand }: { onCommand: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [light, setLight] = useState(() => {
    try {
      return localStorage.getItem("agil-theme") === "light";
    } catch {
      return false;
    }
  });
  const [current, setCurrent] = useState("home");
  useEffect(() => {
    document.documentElement.dataset.theme = light ? "light" : "dark";
    try {
      localStorage.setItem("agil-theme", light ? "light" : "dark");
    } catch {}
  }, [light]);
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main>[id],footer[id]"),
    );
    let frame = 0;
    function update() {
      frame = 0;
      const active = sections
        .filter(
          (el) =>
            el.getBoundingClientRect().top <= Math.max(90, innerHeight * 0.3),
        )
        .pop();
      setCurrent(
        scrollY + innerHeight >= document.documentElement.scrollHeight - 3
          ? "contact"
          : (active?.id ?? "home"),
      );
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const observer = new ResizeObserver(schedule);
    sections.forEach((el) => observer.observe(el));
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    function dismiss(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !headerRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuRef.current?.focus();
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  return (
    <header ref={headerRef} className="site-header">
      <nav
        id="navigation"
        aria-label="Portfolio"
        className={isOpen ? "open" : undefined}
      >
        {activeNavigation.map(({ label, id }) => (
          <a
            aria-current={current === id ? "location" : undefined}
            key={id}
            href={"#" + id}
            onClick={() => setIsOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>
      <div className="actions" role="group" aria-label="Quick controls">
        <button
          className="command-key"
          onClick={() => {
            setIsOpen(false);
            onCommand();
          }}
          aria-label="Open command palette"
          aria-keyshortcuts="Control+k Meta+k"
        >
          K
        </button>
        <button
          className="theme-switch"
          aria-label={light ? "Use dark mode" : "Use light mode"}
          aria-pressed={light}
          onClick={() => setLight((v) => !v)}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            fill="none"
            aria-hidden="true"
          >
            {light ? (
              <path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z" />
            ) : (
              <>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" />
              </>
            )}
          </svg>
        </button>
        <button
          ref={menuRef}
          type="button"
          className="menu"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
