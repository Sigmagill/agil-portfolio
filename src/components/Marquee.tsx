import { Fragment, useState } from "react";
import { marqueeItems } from "../data/portfolio";

export default function Marquee({ reducedMotion }: { reducedMotion: boolean }) {
  const [paused, setPaused] = useState(false);
  const label = paused ? "Resume scrolling banner" : "Pause scrolling banner";
  return (
    <div className="ribbon">
      <button
        type="button"
        className={paused ? "marquee is-paused" : "marquee"}
        disabled={reducedMotion}
        
        aria-label={
          reducedMotion
            ? marqueeItems.join(", ")
            : label + ": " + marqueeItems.join(", ")
        }
        aria-pressed={reducedMotion ? undefined : paused}
        onClick={() => setPaused((value) => !value)}
      >
        <span className="track" aria-hidden="true">
          {[0, 1].map((copy) => (
            <span
              className="sequence"
              key={copy}
              aria-hidden={copy === 1 ? true : undefined}
            >
              {marqueeItems.map((item) => (
                <Fragment key={item}>
                  <span>{item}</span>
                  <i />
                </Fragment>
              ))}
            </span>
          ))}
        </span>
      </button>
    </div>
  );
}
