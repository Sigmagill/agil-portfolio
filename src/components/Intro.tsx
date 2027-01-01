import { useLayoutEffect, useState } from "react";
import { profile } from "../data/portfolio";

const greetings = ["Yo, yo!", "Welcome", "I’m " + profile.brand];


export default function Intro({ reduced }: { reduced: boolean }) {
  const [show, setShow] = useState(!reduced);
  useLayoutEffect(() => {
    if (!show || reduced) return;

    const finish = () => setShow(false);
    const timer = window.setTimeout(finish, 2000);
    window.addEventListener("keydown", finish);
    window.addEventListener("wheel", finish, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", finish);
      window.removeEventListener("wheel", finish);
    };
  }, [show, reduced]);
  if (!show || reduced) return null;
  return (
    <div className="opening" onPointerDown={() => setShow(false)}>
      {greetings.map((line, i) => (
        <div
          className={"welcome-panel panel-" + i}
          key={line}
          aria-hidden="true"
        >
          <div className="welcome-type">
            <span>{line}</span>
            {i === 2 && <img alt="" src="/assets/star.svg" />}
          </div>
        </div>
      ))}
      <button
        type="button"
        onClick={() => setShow(false)}
        className="skip-intro"
      >
        Skip intro ↗
      </button>
    </div>
  );
}
