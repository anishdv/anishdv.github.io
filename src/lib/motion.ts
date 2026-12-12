import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

let lenis: Lenis | null = null;

export function initSmoothScroll(): Lenis | null {
  if (reduceMotion || lenis) return lenis;
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.95, anchors: { offset: -24, duration: 1.4 } });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

export function getLenis(): Lenis | null {
  return lenis;
}

export function scrollToTop(): void {
  if (lenis) lenis.scrollTo(0, { duration: 1.6 });
  else window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
}

export function startReveals(): () => void {
  const targets = document.querySelectorAll<HTMLElement>(".rv, .ln-group");
  if (reduceMotion) {
    targets.forEach((target) => target.classList.add("in"));
    return () => undefined;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -8% 0px" },
  );
  targets.forEach((target) => observer.observe(target));
  return () => observer.disconnect();
}

export { gsap, ScrollTrigger };
