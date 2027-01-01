import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export function useMotion(reducedMotion: boolean) {
  useLayoutEffect(() => {
    if (reducedMotion) return;

    // Keep both the smooth scroll engine and ScrollTrigger on the same clock.
    const lenis = new Lenis({ anchors: true, autoRaf: false });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);

    const context = gsap.context(() => {
      document
        .querySelectorAll<HTMLElement>(".timeline-list,.bio")
        .forEach((element) => {
          gsap.fromTo(
            element,
            { "--line-progress": 0 },
            {
              "--line-progress": 1,
              duration: 0.85,
              ease: "power3.out",
              scrollTrigger: { trigger: element, start: "top 90%", once: true },
            },
          );
        });
      document
        .querySelectorAll<HTMLElement>(".timeline-list")
        .forEach((list) => {
          gsap.fromTo(
            list,
            { "--journey": 0 },
            {
              "--journey": 1,
              ease: "none",
              scrollTrigger: {
                trigger: list,
                start: "top 85%",
                end: "bottom 58%",
                scrub: 0.35,
              },
            },
          );
        });
      document
        .querySelectorAll<HTMLElement>(".block .kicker")
        .forEach((label) => {
          gsap.from(label, {
            x: -18,
            opacity: 0,
            duration: 0.54,
            ease: "power3.out",
            scrollTrigger: { trigger: label, start: "top 96%", once: true },
          });
        });
      // Start the motion as content enters the viewport. All text is visible
      // without this effect, and it runs only once per element.
      document
        .querySelectorAll<HTMLElement>("[data-reveal]:not(.kicker)")
        .forEach((element) => {
          gsap.from(element, {
            y: 22,
            opacity: 0.25,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 94%",
              once: true,
            },
          });
        });
    });

    const resize = new ResizeObserver(() => ScrollTrigger.refresh());
    resize.observe(document.body);
    return () => {
      resize.disconnect();
      context.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [reducedMotion]);
}
