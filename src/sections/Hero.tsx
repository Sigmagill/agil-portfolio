import { useEffect, useState, type PointerEvent } from "react";
import { profile } from "../data/portfolio";
import Portrait from "../components/Portrait";
import Marquee from "../components/Marquee";

const roles = [
  "Web Developer",
  "Mobile Developer",
  "Business Planning",
  "Computer Vision",
  "Financial Analysis",
];
export default function Hero({
  reducedMotion,
  background,
}: {
  reducedMotion: boolean;
  background: boolean;
}) {
  const [role, setRole] = useState(0);
  useEffect(() => {
    if (reducedMotion) return;
    const timer = setInterval(() => {
      if (!document.hidden) setRole((n) => (n + 1) % roles.length);
    }, 2900);
    return () => clearInterval(timer);
  }, [reducedMotion]);
  function parallax(e: PointerEvent<HTMLDivElement>) {
    if (!reducedMotion && e.pointerType === "mouse")
      e.currentTarget.style.setProperty(
        "--portrait-shift",
        (e.clientX / innerWidth - 0.5) * 12 + "px",
      );
  }
  return (
    <div
      id="home"
      className="cover"
      data-effects={background && !reducedMotion ? "on" : "off"}
      onPointerMove={parallax}
    >
      {background && !reducedMotion && (
        <div className="meteors" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
      )}
      <div className="rising" aria-hidden="true">
        {Array.from({ length: 14 }, (_, i) => (
          <i
            key={i}
            className={i % 5 === 0 ? "square" : "symbol"}
            style={{
              left: ((i * 37) % 100) + "%",
              width: 18 + ((i * 11) % 63),
              animationDuration: 14 + ((i * 7) % 17) + "s",
              animationDelay: -((i * 4.31) % (14 + ((i * 7) % 17))) + "s",
            }}
          >
            {i % 5 !== 0 && (
              <svg viewBox="0 0 48 48">
                <path
                  d={
                    [
                      "",
                      "M24 42 6 24C-5 7 16 1 24 15 32 1 53 7 42 24Z",
                      "M24 3 30 17 45 19 34 29 37 44 24 36 11 44 14 29 3 19 18 17Z",
                      "M24 2 45 41H3Z",
                      "M24 1Q26 22 47 24 26 26 24 47 22 26 1 24 22 22 24 1Z",
                    ][i % 5]
                  }
                />
              </svg>
            )}
          </i>
        ))}
      </div>
      <div className="flight" aria-hidden="true">
        <svg viewBox="0 0 50 38">
          <path d="M2 1 48 19 2 37 10 19Z" fill="currentColor" />
          <path d="M10 19H48L7 30Z" fill="#101114" opacity=".48" />
        </svg>
      </div>
      <div className="hero-name" aria-label={profile.name}>
        <span aria-hidden="true">
          {[...profile.name].map((letter, i) => (
            <b key={i} style={{ animationDelay: i * 34 + "ms" }}>
              {letter === " " ? " " : letter}
            </b>
          ))}
        </span>
      </div>
      <div className="cover-art">
        <div className="embers" aria-hidden="true">
          {Array.from({ length: 30 }, (_, i) => (
            <i
              key={i}
              style={{
                left: ((i * 37) % 99) + "%",
                animationDelay: -((i * 1.37) % 6) + "s",
                animationDuration: 4 + (i % 5) + "s",
                width: 2 + (i % 3) + "px",
              }}
            />
          ))}
        </div>
        <h1>
          {profile.headline.map((word) => (
            <span key={word}>{word}</span>
          ))}
        </h1>
        <Portrait />
      </div>
      <div className="cover-actions">
        <div className="role-display">
          <small>↘ {profile.role}</small>
          <div>
            <strong key={role} aria-label={roles[role]}>
              {Array.from(roles[role], (c, i) => (
                <span
                  aria-hidden="true"
                  key={i}
                  style={{ animationDelay: i * 16 + "ms" }}
                >
                  {c === " " ? " " : c}
                </span>
              ))}
            </strong>
          </div>
        </div>
        <a href="#projects" className="view-work">
          Explore my work <span>↗</span>
        </a>
      </div>
      <Marquee reducedMotion={reducedMotion} />
    </div>
  );
}
