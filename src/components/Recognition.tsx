import { useEffect, useRef } from "react";
import { achievements } from "../data/content";
import { gsap, reduceMotion, ScrollTrigger } from "../lib/motion";
import { Lines } from "./ui";

export function Recognition() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || reduceMotion) return;
    const cards = grid.querySelectorAll<HTMLElement>(".b2");
    gsap.set(cards, { opacity: 0, y: 40 });
    const batch = ScrollTrigger.batch(cards, {
      start: "top 88%",
      once: true,
      onEnter: (entered) => gsap.to(entered, { opacity: 1, y: 0, duration: 1.1, ease: "expo.out", stagger: 0.08 }),
    });

    const counters = [...grid.querySelectorAll<HTMLElement>("[data-count]")].map((node) => {
      const match = (node.dataset.count ?? "").match(/^([\d.]+)(.*)$/);
      if (!match) return null;
      const target = parseFloat(match[1]);
      const decimals = match[1].includes(".") ? match[1].split(".")[1].length : 0;
      const suffix = match[2];
      const state = { value: 0 };
      node.textContent = `${(0).toFixed(decimals)}${suffix}`;
      return ScrollTrigger.create({
        trigger: node,
        start: "top 88%",
        once: true,
        onEnter: () =>
          gsap.to(state, {
            value: target,
            duration: 1.6,
            ease: "expo.out",
            onUpdate: () => {
              node.textContent = `${state.value.toFixed(decimals)}${suffix}`;
            },
          }),
      });
    });

    return () => {
      batch.forEach((trigger) => trigger.kill());
      counters.forEach((trigger) => trigger?.kill());
    };
  }, []);

  return (
    <section id="recognition" className="sec" aria-labelledby="rec-h">
      <div className="wrap shead">
        <Lines id="rec-h" lines={["Coding Profiles"]} />
        <p className="shead-r rv">Competitive programming keeps my data structures and algorithms sharp.</p>
      </div>
      <div ref={gridRef} className="wrap bento">
        {achievements.map((item, index) => (
          <a
            key={item.title}
            className={`b2 b2-${index}`}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            data-cur={item.site}
            aria-label={`${item.title}: ${item.site} profile`}
          >
            <span className="mono">{item.unit}</span>
            <b data-count={item.value}>{item.value}</b>
            <div>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
