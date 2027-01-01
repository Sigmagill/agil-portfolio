import { useRef, useState } from "react";
import { certificates, type Certificate } from "../data/portfolio";
import SectionLabel from "../components/SectionLabel";
import Overlay from "../components/Overlay";

const FALLBACK_CERT = "/certificates/slide-1.jpg";

function getCertImage(item: Certificate): string {
  if (item.image) return item.image;
  if (item.url && /\.(png|jpe?g|webp|svg)$/i.test(item.url)) return item.url;
  return FALLBACK_CERT;
}

const samples: Certificate[] = Array.from({ length: 7 }, (_, i) => ({
  title: `Certificate ${i + 1}`,
  issuer: "Certificate",
  year: 0,
  url: "",
  image: `/certificates/slide-${i + 1}.jpg`,
}));

const items = certificates.length
  ? [...certificates].sort((a, b) => b.year - a.year)
  : samples;

export default function Certificates() {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [opened, setOpened] = useState<Certificate | null>(null);

  function go(n: number) {
    const el = track.current;
    if (!el) return;
    const next = Math.max(0, Math.min(items.length - 1, n));
    if (next === index) return;
    el.scrollTo({
      left: el.clientWidth * next,
      behavior: matchMedia("(prefers-reduced-motion:reduce)").matches
        ? "instant"
        : "smooth",
    });
  }

  return (
    <section id="certificates" className="block">
      <SectionLabel>Certificates</SectionLabel>
      <div className="cert-layout">
        <div>
          <h2>
            Certificates<em>.</em>
          </h2>
          <div className="slide-buttons">
            <button
              onClick={() => go(index - 1)}
              disabled={index === 0}
              aria-label="Previous certificate"
            >
              ←
            </button>
            <span aria-live="polite">
              {index + 1} / {items.length}
            </span>
            <button
              onClick={() => go(index + 1)}
              disabled={index === items.length - 1}
              aria-label="Next certificate"
            >
              →
            </button>
          </div>
        </div>
        <div
          ref={track}
          className="cert-track"
          data-lenis-prevent-horizontal
          role="region"
          aria-label="Certificate gallery"
          tabIndex={0}
          onKeyDown={(e) => {
            if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
              e.preventDefault();
              go(index + (e.key === "ArrowLeft" ? -1 : 1));
            }
          }}
          onScroll={(e) => {
            const width = e.currentTarget.clientWidth;
            if (!width) return;
            setIndex(
              Math.max(
                0,
                Math.min(
                  items.length - 1,
                  Math.round(e.currentTarget.scrollLeft / width),
                ),
              ),
            );
          }}
        >
          {items.map((item, i) => (
            <article key={i}>
              <button
                tabIndex={index === i ? 0 : -1}
                onClick={() => setOpened(item)}
                aria-label={"Preview " + item.title}
              >
                <img src={getCertImage(item)} alt={item.title} />
              </button>
              <div className="cert-caption">
                <strong>{item.title}</strong>
                <span>
                  {item.year ? `${item.issuer} · ${item.year}` : item.issuer}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
      {opened && (
        <Overlay label={opened.title} onClose={() => setOpened(null)}>
          <img
            className="cert-large"
            src={getCertImage(opened)}
            alt={opened.title}
          />
          {opened.url && (
            <a
              className="cert-link"
              href={opened.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              View certificate ↗
            </a>
          )}
        </Overlay>
      )}
    </section>
  );
}