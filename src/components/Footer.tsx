import { useEffect, useRef } from "react";
import { navLinks, profile } from "../data/content";
import { finePointer, gsap, reduceMotion, scrollToTop } from "../lib/motion";
import { Arrow } from "./ui";

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const wordRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    const word = wordRef.current;
    if (!footer || !word) return;

    const fit = () => {
      word.style.setProperty("--fw", "100px");
      const container = word.parentElement;
      if (!container) return;
      const width = container.clientWidth - parseFloat(getComputedStyle(container).paddingLeft) * 2;
      word.style.setProperty("--fw", `${(100 * width) / word.scrollWidth}px`);
    };
    document.fonts.ready.then(fit);
    addEventListener("resize", fit);

    if (reduceMotion) return () => removeEventListener("resize", fit);

    const context = gsap.context(() => {
      gsap.fromTo(footer.querySelector(".ft-in"), { yPercent: -28 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: footer, start: "top bottom", end: "bottom bottom", scrub: true } });
      gsap.fromTo(word.querySelectorAll(".fwc > span"), { yPercent: 108 }, { yPercent: 0, duration: 1.3, ease: "expo.out", stagger: 0.07, scrollTrigger: { trigger: word, start: "top 95%", toggleActions: "play none none reverse" } });
    }, footer);

    const letters = [...word.querySelectorAll<HTMLElement>(".fwc")];
    let pointerX = -1;
    let pointerY = -1;
    let focus = 0.5;
    let amount = 0;
    const onMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
    };
    const onLeave = () => {
      pointerX = -1;
    };
    const tick = () => {
      const box = word.getBoundingClientRect();
      const inside = pointerX >= box.left && pointerX <= box.right && pointerY >= box.top - 40 && pointerY <= box.bottom;
      if (inside) focus += ((pointerX - box.left) / box.width - focus) * 0.12;
      amount += ((inside ? 400 : 0) - amount) * 0.09;
      if (amount < 0.5 && !inside) {
        letters.forEach((letter) => letter.style.setProperty("--w", "500"));
        return;
      }
      const centers = letters.map((letter) => {
        const rect = letter.getBoundingClientRect();
        return (rect.left + rect.width / 2 - box.left) / box.width;
      });
      const weights = centers.map((center) => Math.exp(-((center - focus) ** 2) / (2 * 0.16 ** 2)));
      const mean = weights.reduce((sum, value) => sum + value, 0) / weights.length;
      letters.forEach((letter, index) => {
        const weight = Math.max(100, Math.min(900, 500 + amount * (weights[index] - mean) * 2.2));
        letter.style.setProperty("--w", weight.toFixed(0));
      });
    };
    if (finePointer) {
      footer.addEventListener("pointermove", onMove);
      footer.addEventListener("pointerleave", onLeave);
      gsap.ticker.add(tick);
    }

    return () => {
      removeEventListener("resize", fit);
      context.revert();
      footer.removeEventListener("pointermove", onMove);
      footer.removeEventListener("pointerleave", onLeave);
      gsap.ticker.remove(tick);
    };
  }, []);

  return (
    <footer ref={footerRef} className="ft">
      <div className="ft-in">
        <div className="wrap">
          <div className="ft-grid">
            <div className="ft-mail">
              <span className="mono">Say hello</span>
              <a href={`mailto:${profile.email}`} className="ft-big">
                {profile.email}
                <Arrow className="ft-big-ar" />
              </a>
              <p className="ft-now">
                <span className="live" />
                Open to backend and platform roles
              </p>
            </div>
            <nav className="ft-links" aria-label="Footer">
              <div>
                <h2>Site</h2>
                <ul>
                  {navLinks.map((link) => (
                    <li key={link.href}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2>Follow</h2>
                <ul>
                  <li>
                    <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a href={profile.github} target="_blank" rel="noopener noreferrer">
                      GitHub
                    </a>
                  </li>
                  <li>
                    <a href={profile.resumeHref} target="_blank" rel="noopener noreferrer">
                      Résumé
                    </a>
                  </li>
                </ul>
              </div>
            </nav>
          </div>
          <p ref={wordRef} className="ft-word" aria-hidden="true">
            {profile.firstName.split("").map((char, index) => (
              <span key={index} className="fwc">
                <span>{char}</span>
              </span>
            ))}
          </p>
          <div className="ft-bot">
            <span>
              © {profile.copyrightYear} {profile.firstName} {profile.lastName}. Software engineer.
            </span>
            <button type="button" className="ft-top" onClick={scrollToTop}>
              Back to top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
