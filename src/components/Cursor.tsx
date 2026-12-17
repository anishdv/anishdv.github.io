import { useEffect, useRef } from "react";
import { finePointer, gsap, reduceMotion } from "../lib/motion";

const darkSurfaces = ".hero, .mnav, .closing, .cv-card, .wkc:nth-child(2) .wkc-in, .sk-row[data-on='true'], .hd.menu-on";
const lightSurfaces = ".btn-light";
const accentSurfaces = ".b2-0";

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const label = labelRef.current;
    if (!dot || !label || !finePointer || reduceMotion) return;

    document.documentElement.classList.add("has-cur");
    let targetX = innerWidth / 2;
    let targetY = innerHeight / 2;
    let x = targetX;
    let y = targetY;

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      dot.classList.add("on");
    };
    const onLeave = () => dot.classList.remove("on");
    const onOver = (event: PointerEvent) => {
      const target = event.target as Element | null;
      dot.classList.toggle("inv", Boolean(target?.closest(darkSurfaces) && !target.closest(lightSurfaces)));
      dot.classList.toggle("acc", Boolean(target?.closest(accentSurfaces)));
      const labelled = target?.closest<HTMLElement>("[data-cur]");
      if (labelled) {
        label.textContent = labelled.dataset.cur ?? "";
        dot.classList.add("lab");
        dot.classList.remove("link");
        return;
      }
      dot.classList.remove("lab");
      dot.classList.toggle("link", Boolean(target?.closest("a, button, [role='button']")));
    };
    const tick = () => {
      x += (targetX - x) * 0.28;
      y += (targetY - y) * 0.28;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    addEventListener("pointermove", onMove);
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.addEventListener("pointerover", onOver);
    gsap.ticker.add(tick);

    return () => {
      document.documentElement.classList.remove("has-cur");
      removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("pointerover", onOver);
      gsap.ticker.remove(tick);
    };
  }, []);

  return (
    <div ref={dotRef} className="cur" aria-hidden="true">
      <span ref={labelRef} />
    </div>
  );
}
