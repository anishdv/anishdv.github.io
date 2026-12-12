import { useEffect, useRef } from "react";
import { profile } from "../data/content";
import { gsap } from "../lib/motion";

const words = ["BACKENDS", "WORKFLOWS", "SYSTEMS", "TOOLING", "PIPELINES"];
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export function Loader({ onDone }: { onDone: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLParagraphElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLElement>(null);
  const scrambleRef = useRef<HTMLSpanElement>(null);
  const doneRef = useRef(onDone);

  useEffect(() => {
    const root = rootRef.current;
    const word = wordRef.current;
    const count = countRef.current;
    const bar = barRef.current;
    const scramble = scrambleRef.current;
    if (!root || !word || !count || !bar || !scramble) return;

    const letters = [...word.querySelectorAll<HTMLSpanElement>("span")];
    gsap.set(letters, { yPercent: 105 });
    const started = performance.now();
    const progress = { value: 0 };
    let loaded = 0;
    let lastSwap = 0;
    let wordIndex = 0;
    let lastFrame = started;
    let scrambleTimer = 0;

    Promise.race([document.fonts.ready, new Promise((resolve) => setTimeout(resolve, 900))]).then(() => {
      loaded = 1;
    });
    const fallback = window.setTimeout(() => (loaded = 1), 1400);

    Promise.race([document.fonts.load('100 100px "Inter Variable"'), new Promise((resolve) => setTimeout(resolve, 600))]).then(() => {
      word.classList.add("ok");
      gsap.to(letters, { yPercent: 0, duration: 0.85, ease: "expo.out", stagger: 0.04 });
    });

    const render = () => {
      const value = progress.value;
      count.textContent = String(Math.round(value * 100)).padStart(3, "0");
      bar.style.transform = `scaleX(${value})`;
      letters.forEach((letter, index) => {
        const local = Math.min(1, Math.max(0, value * (letters.length + 1.5) - index));
        letter.style.fontWeight = String(Math.round((100 + 460 * local) / 20) * 20);
      });
      const now = performance.now();
      if (now - lastSwap > 420) {
        lastSwap = now;
        wordIndex = (wordIndex + 1) % words.length;
        const next = words[wordIndex];
        let revealed = 0;
        window.clearInterval(scrambleTimer);
        scrambleTimer = window.setInterval(() => {
          revealed += 1;
          scramble.textContent = next
            .split("")
            .map((char, index) => (index < revealed ? char : alphabet[Math.floor(Math.random() * 26)]))
            .join("");
          if (revealed >= next.length) window.clearInterval(scrambleTimer);
        }, 30);
      }
    };

    const exit = () => {
      window.clearInterval(scrambleTimer);
      scramble.textContent = "READY";
      try {
        sessionStorage.setItem("ad-visited", "1");
      } catch {
        /* storage can be unavailable in private modes */
      }
      const main = document.getElementById("main");
      gsap
        .timeline({
          onComplete: () => {
            if (main) gsap.set(main, { clearProps: "transform" });
            doneRef.current();
          },
        })
        .to(letters, { yPercent: -30, opacity: 0, duration: 0.45, ease: "power3.in", stagger: 0.025 }, 0)
        .to(root.querySelectorAll(".ldr-top, .ldr-bar, .ldr-scr"), { opacity: 0, duration: 0.3 }, 0)
        .to(root, { yPercent: -100, clipPath: "inset(0 0 0 0 round 0 0 48px 48px)", duration: 0.85, ease: "expo.inOut" }, 0.2)
        .fromTo(main, { y: () => innerHeight * 0.12 }, { y: 0, duration: 0.85, ease: "expo.out" }, 0.4);
    };

    const tick = () => {
      const now = performance.now();
      const elapsed = (now - started) / 1000;
      const goal = Math.min(loaded, Math.min(1, elapsed / 0.9));
      const frames = Math.min(30, (now - lastFrame) / 16.7);
      lastFrame = now;
      progress.value += (goal - progress.value) * (1 - Math.pow(0.8, frames));
      if (goal === 1 && progress.value > 0.99) progress.value = 1;
      render();
      if (progress.value >= 1) {
        gsap.ticker.remove(tick);
        exit();
      }
    };
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      window.clearInterval(scrambleTimer);
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <div ref={rootRef} className="ldr" aria-hidden="true">
      <div className="ldr-top">
        <span className="ldr-w">
          <i />
          {profile.firstName} {profile.lastName} — Portfolio {profile.copyrightYear}
        </span>
        <span ref={countRef} className="ldr-n">
          000
        </span>
      </div>
      <div className="ldr-bot">
        <span ref={scrambleRef} className="ldr-scr">
          {words[0]}
        </span>
        <div className="ldr-bar">
          <i ref={barRef} />
        </div>
        <p ref={wordRef} className="ldr-word">
          {profile.firstName.split("").map((char, index) => (
            <span key={index}>{char}</span>
          ))}
          <sup>©{String(profile.copyrightYear).slice(2)}</sup>
        </p>
      </div>
    </div>
  );
}
