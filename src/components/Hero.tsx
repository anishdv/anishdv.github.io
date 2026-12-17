import { useEffect, useRef, useState, type CSSProperties } from "react";
import { navLinks, profile } from "../data/content";
import { finePointer, gsap, reduceMotion } from "../lib/motion";
import { PillLink, TextLink } from "./ui";

type Card = { k: string; v: string; dark?: boolean; pos: CSSProperties; from: [number, number, number]; tilt: number; depth: number };

const cards: Card[] = [
  { k: "B.Tech", v: "PEC Chandigarh", pos: { left: "4%", top: "20%", "--top-m": "25%" } as CSSProperties, from: [340, 240, 40], tilt: -6, depth: 1 },
  { k: "Languages", v: "Python · JavaScript · C++", dark: true, pos: { right: "4%", top: "16%", "--top-m": "7%" } as CSSProperties, from: [-200, 280, -40], tilt: 5, depth: 0.6 },
  { k: "Database", v: "PostgreSQL", pos: { right: "0%", top: "47%" }, from: [-240, 0, -30], tilt: -4, depth: 1.3 },
  { k: "AI tooling", v: "RAG · MCP", dark: true, pos: { left: "0%", top: "53%" }, from: [330, -40, 35], tilt: 4, depth: 0.8 },
  { k: "At Cisco", v: "2 years", pos: { right: "20%", top: "72%" }, from: [-120, -220, -20], tilt: 3, depth: 1.1 },
];

function istTime() {
  return new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" });
}

export function Hero({ ready, onMenu }: { ready: boolean; onMenu: () => void }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [time, setTime] = useState(istTime);

  useEffect(() => {
    const id = setInterval(() => setTime(istTime()), 30_000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || reduceMotion || !finePointer) return;

    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    const onMove = (event: PointerEvent) => {
      targetX = event.clientX / innerWidth - 0.5;
      targetY = event.clientY / innerHeight - 0.5;
    };
    const tick = () => {
      x += (targetX - x) * 0.06;
      y += (targetY - y) * 0.06;
      stage.style.setProperty("--px", x.toFixed(4));
      stage.style.setProperty("--py", y.toFixed(4));
    };

    addEventListener("pointermove", onMove);
    gsap.ticker.add(tick);
    return () => {
      removeEventListener("pointermove", onMove);
      gsap.ticker.remove(tick);
    };
  }, []);

  return (
    <div className={`hero-wrap ${ready ? "is-in" : ""}`}>
      <section className="hero" aria-label="Introduction">
        <div className="hero-floor" aria-hidden="true" />

        <div className="hero-top">
          <a className="hero-logo" href="#top">
            <img className="hero-avatar" src={profile.images.avatar} alt="" width={34} height={34} />
            {profile.firstName} {profile.lastName}
          </a>
          <nav className="hero-pnav" aria-label="Main">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
            <PillLink href={profile.resumeHref} download="Anish_Devnani_Resume.pdf" variant="acc" className="btn-sm hero-cv">
              Résumé
            </PillLink>
            <button className="hero-burger" type="button" aria-label="Open menu" onClick={onMenu}>
              <i />
              <i />
            </button>
          </nav>
        </div>

        <div className="hero-copy">
          <p className="hero-kicker mono">
            {profile.title} · {profile.company}
          </p>
          <h1>
            <span className="hn-l">
              <span>Systems,</span>
            </span>
            <span className="hn-l">
              <em>shipped.</em>
            </span>
          </h1>
          <div className="hero-side">
            <p>I design durable workflows, distributed services and AI-assisted developer tools, then make sure they survive production.</p>
            <div className="hero-actions">
              <PillLink href="#work" variant="light">
                View my work
              </PillLink>
              <TextLink href="#contact">Get in touch</TextLink>
            </div>
            <p className="hero-loc mono">
              {profile.location} · {time} IST
            </p>
          </div>
        </div>

        <div ref={stageRef} className="hero-stage">
          <div className="hero-sun" aria-hidden="true" />
          <div className="hero-portrait">
            <img
              src={profile.images.cutout}
              srcSet={`${profile.images.cutoutSmall} 437w, ${profile.images.cutout} 873w`}
              sizes="(max-width: 900px) 70vw, 36vw"
              width={873}
              height={1128}
              alt={`Illustrated portrait of ${profile.firstName} ${profile.lastName}`}
              fetchPriority="high"
              draggable={false}
            />
          </div>
          <div className="hero-fade" aria-hidden="true" />
          <ul className="hero-cards" aria-label="Highlights">
            {cards.map((card, index) => (
              <li
                key={card.k}
                className={`hc ${card.dark ? "hc-dk" : ""}`}
                style={
                  {
                    ...card.pos,
                    "--fx": `${card.from[0]}px`,
                    "--fy": `${card.from[1]}px`,
                    "--ry": `${card.from[2]}deg`,
                    "--r": `${card.tilt}deg`,
                    "--z": card.depth,
                    "--d": `${1.05 + index * 0.14}s`,
                  } as CSSProperties
                }
              >
                <div className="hc-in">
                  <span className="mono">{card.k}</span>
                  <b>{card.v}</b>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
