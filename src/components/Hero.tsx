import { useEffect, useRef, useState } from "react";
import { navLinks, profile } from "../data/content";
import { finePointer, getLenis, gsap, reduceMotion } from "../lib/motion";
import { PillLink, TextLink } from "./ui";

const ringText = "BACKEND SYSTEMS ✦ DURABLE WORKFLOWS ✦ DISTRIBUTED APPS ✦ AI DEVELOPER TOOLS ✦ GO · PYTHON · POSTGRES ✦";

function istTime() {
  return new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" });
}

export function Hero({ ready, onMenu }: { ready: boolean; onMenu: () => void }) {
  const ringRef = useRef<SVGSVGElement>(null);
  const sunRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const [time, setTime] = useState(istTime);

  useEffect(() => {
    const id = setInterval(() => setTime(istTime()), 30_000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const ring = ringRef.current;
    const sun = sunRef.current;
    const portrait = portraitRef.current;
    if (!ring || !sun || !portrait || reduceMotion) return;

    let angle = 0;
    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    const onMove = (event: PointerEvent) => {
      targetX = event.clientX / innerWidth - 0.5;
      targetY = event.clientY / innerHeight - 0.5;
    };
    const tick = (_time: number, delta: number) => {
      const velocity = Math.min(Math.abs(getLenis()?.velocity ?? 0), 60);
      angle = (angle + (0.012 + velocity * 0.004) * delta) % 360;
      ring.style.transform = `rotate(${angle}deg)`;
      x += (targetX - x) * 0.06;
      y += (targetY - y) * 0.06;
      sun.style.transform = `translate(${x * -22}px, ${y * -14}px)`;
      portrait.style.transform = `translateX(${x * 14}px)`;
    };

    if (finePointer) addEventListener("pointermove", onMove);
    gsap.ticker.add(tick);
    return () => {
      removeEventListener("pointermove", onMove);
      gsap.ticker.remove(tick);
    };
  }, []);

  return (
    <div className={`hero-wrap ${ready ? "is-in" : ""}`}>
      <section className="hero" aria-label="Introduction">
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

        <p className="hero-meta hero-meta-l mono">
          Now
          <b>
            {profile.title} at {profile.company}
          </b>
        </p>
        <p className="hero-meta hero-meta-r mono">
          Based in
          <b>
            {profile.location} · {time} IST
          </b>
        </p>

        <div className="hero-stage" aria-hidden="true">
          <div className="hero-ring-wrap">
            <svg ref={ringRef} className="hero-ring" viewBox="0 0 760 760">
              <defs>
                <path id="hero-ring-path" d="M380,380 m-345,0 a345,345 0 1,1 690,0 a345,345 0 1,1 -690,0" />
              </defs>
              <text>
                <textPath href="#hero-ring-path" textLength="2150" lengthAdjust="spacing">
                  {ringText}
                </textPath>
              </text>
            </svg>
          </div>
          <div className="hero-sun-wrap">
            <div ref={sunRef} className="hero-sun" />
          </div>
        </div>

        <div className="hero-portrait-stage">
          <div ref={portraitRef} className="hero-portrait">
            <img
              src={profile.images.cutout}
              srcSet={`${profile.images.cutoutSmall} 437w, ${profile.images.cutout} 873w`}
              sizes="(max-width: 900px) 80vw, 40vw"
              width={873}
              height={1128}
              alt={`Illustrated portrait of ${profile.firstName} ${profile.lastName}`}
              fetchPriority="high"
              draggable={false}
            />
          </div>
        </div>

        <div className="hero-name">
          <p className="mono">Hello, I'm</p>
          <h1 aria-label={`${profile.firstName} ${profile.lastName}, ${profile.title}`}>
            <span className="hn-l" aria-hidden="true">
              <span>{profile.firstName}</span>
            </span>
            <span className="hn-l" aria-hidden="true">
              <em>{profile.lastName}.</em>
            </span>
          </h1>
        </div>

        <div className="hero-side">
          <p>I build reliable backend systems, durable workflows and AI-assisted developer tools.</p>
          <div className="hero-actions">
            <PillLink href="#work" variant="ink">
              View my work
            </PillLink>
            <TextLink href="#contact">Say hello</TextLink>
          </div>
        </div>
      </section>
    </div>
  );
}
