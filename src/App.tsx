import Intro from "./components/Intro";
import { usePointerEffects } from "./hooks/usePointerEffects";
import { useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import Hero from "./sections/Hero";
import Navbar from "./components/Navbar";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Organizations from "./sections/Organizations";
import Certificates from "./sections/Certificates";
import Education from "./sections/Education";
import Contact from "./sections/Contact";
import Backdrop from "./components/Backdrop";
import CaseStudy from "./components/CaseStudy";
import CommandPalette from "./components/CommandPalette";
import { showCertificates } from "./data/portfolio";
import { useMotion } from "./hooks/useMotion";
import { useReducedMotion } from "./hooks/useReducedMotion";
export default function App() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  async function toggleMusic() {
    const player = audio.current;
    if (!player) return;
    if (!player.paused) {
      player.pause();
      return;
    }
    try {
      player.volume = 0.35;
      await player.play();
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }
  const reducedMotion = useReducedMotion();
  const [background, setBackground] = useState(true);
  const [command, setCommand] = useState(false);
  const [project, setProject] = useState<string | null>(null);
  useMotion(reducedMotion);
  usePointerEffects(reducedMotion);
  useEffect(() => {
    const hash = location.hash.slice(1);
    const frame = requestAnimationFrame(() =>
      document.getElementById(hash)?.scrollIntoView({ behavior: "instant" }),
    );
    return () => cancelAnimationFrame(frame);
  }, []);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setProject(null);
        setCommand((s) => !s);
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  useEffect(() => {
    let prior = scrollY,
      stamp = performance.now(),
      timer = 0;
    function scroll() {
      const now = performance.now(),
        v = Math.min(2, Math.abs(scrollY - prior) / Math.max(1, now - stamp));
      prior = scrollY;
      stamp = now;
      document.documentElement.style.setProperty(
        "--progress",
        String(
          scrollY /
            Math.max(1, document.documentElement.scrollHeight - innerHeight),
        ),
      );
      document.documentElement.style.setProperty(
        "--scroll-skew",
        reducedMotion ? "0deg" : Math.min(2, v) + "deg",
      );
      document.body.classList.toggle("scrolled", scrollY > 40);
      if (!reducedMotion)
        document
          .querySelectorAll(".track,.skill-track")
          .forEach((el) =>
            el
              .getAnimations()
              .forEach((a) => a.updatePlaybackRate(1 + v * 0.22)),
          );
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        document.documentElement.style.setProperty("--scroll-skew", "0deg");
        document
          .querySelectorAll(".track,.skill-track")
          .forEach((el) =>
            el.getAnimations().forEach((a) => a.updatePlaybackRate(1)),
          );
      }, 130);
    }
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", scroll);
      clearTimeout(timer);
    };
  }, [reducedMotion]);
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <Intro reduced={reducedMotion} />
      <Backdrop enabled={background} reduced={reducedMotion} />
      <div className="scroll-progress" aria-hidden="true" />
      <a className="skip-link tw:sr-only tw:focus:not-sr-only" href="#about">
        Skip to content
      </a>
      <audio
        ref={audio}
        src="/music/background.mp3"
        preload="none"
        loop
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <Navbar onCommand={() => setCommand(true)} />
      <main>
        <Hero reducedMotion={reducedMotion} background={background} />
        <About />
        <Education />
        <Skills />
        <Projects onOpen={setProject} />
        <Organizations />
        {showCertificates && <Certificates />}
      </main>
      <Contact onCommand={() => setCommand(true)} />
      {project && (
        <CaseStudy id={project} onClose={() => setProject(null)} />
      )}{" "}
      {command && (
        <CommandPalette
          musicLabel={
            playing ? "Pause music" : failed ? "Retry music" : "Play music"
          }
          toggleMusic={toggleMusic}
          onClose={() => setCommand(false)}
          onProject={setProject}
          background={background}
          onToggle={() => setBackground((s) => !s)}
        />
      )}
    </MotionConfig>
  );
}
