import { useEffect, useRef } from "react";
import { navLinks, profile } from "../data/content";
import { gsap, reduceMotion } from "../lib/motion";
import { Arrow } from "./ui";

const isWide = () => innerWidth > 900;

export function Hero({ ready, onMenu }: { ready: boolean; onMenu: () => void }) {
  const heroRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const openTagRef = useRef<HTMLSpanElement>(null);
  const closeTagRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const panel = panelRef.current;
    const name = nameRef.current;
    const openTag = openTagRef.current;
    const closeTag = closeTagRef.current;
    if (!hero || !panel || !name || !openTag || !closeTag) return;

    const fit = () => {
      const pad = parseFloat(getComputedStyle(hero).getPropertyValue("--pad")) || 28;
      const wide = isWide();
      const available = wide ? hero.clientWidth - panel.offsetWidth - pad * 3 : hero.clientWidth - pad * 2;
      const top = wide ? pad + 92 : 96;
      const maxHeight = wide ? Math.min(hero.clientHeight * 0.5, hero.clientHeight - top - 230) : innerHeight * 0.22;
      name.style.fontSize = "100px";
      const box = name.getBoundingClientRect();
      name.style.fontSize = `${Math.min((100 * available) / box.width, (100 * maxHeight) / box.height)}px`;
      name.style.left = `${pad}px`;
      name.style.top = `${top}px`;
      const fitted = name.getBoundingClientRect();
      const heroBox = hero.getBoundingClientRect();
      openTag.style.left = `${pad}px`;
      openTag.style.top = `${top - 17}px`;
      closeTag.style.left = `${fitted.right - heroBox.left - 38}px`;
      closeTag.style.top = `${fitted.bottom - heroBox.top + 9}px`;
      hero.style.setProperty("--name-mid", wide ? "0px" : `${fitted.top - heroBox.top + fitted.height * 0.5}px`);
    };

    fit();
    document.fonts.ready.then(fit);
    addEventListener("resize", fit);
    return () => removeEventListener("resize", fit);
  }, []);

  useEffect(() => {
    const portrait = portraitRef.current;
    if (!portrait || reduceMotion) return;
    let target = 0;
    let current = 0;
    const onMove = (event: PointerEvent) => {
      target = event.clientX / innerWidth - 0.5;
    };
    const tick = () => {
      current += (target - current) * 0.06;
      if (isWide()) portrait.style.transform = `translateX(${current * 18}px) rotateY(${current * 10}deg)`;
    };
    addEventListener("pointermove", onMove);
    gsap.ticker.add(tick);
    return () => {
      removeEventListener("pointermove", onMove);
      gsap.ticker.remove(tick);
    };
  }, []);

  const letters = profile.firstName.toUpperCase().split("");

  return (
    <div className={`hero-wrap ${ready ? "is-in" : ""}`}>
      <section ref={heroRef} className="hero" aria-label="Introduction">
        <div className="hero-glow" />
        <div className="hero-haze" />
        <div className="hero-clip">
          <h1 ref={nameRef} className="hero-name" aria-label={`${profile.firstName} ${profile.lastName}, ${profile.title}`}>
            {letters.map((letter, index) => (
              <span key={index} aria-hidden="true" style={{ transitionDelay: `${index * 50}ms` }}>
                {letter}
              </span>
            ))}
          </h1>
          <span ref={openTagRef} className="hero-tag" aria-hidden="true">
            &lt;h1&gt;
          </span>
          <span ref={closeTagRef} className="hero-tag" aria-hidden="true">
            &lt;/h1&gt;
          </span>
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

        <a className="hero-logo" href="#top">
          <img className="hero-avatar" src={profile.images.avatar} alt="" width={34} height={34} />
          {profile.firstName}
        </a>

        <div className="hero-lede">
          <p className="hero-role">
            <i />
            {profile.title} · {profile.company}
          </p>
          <div className="hero-actions">
            <a className="hero-cta" href="#work">
              View my work
              <Arrow className="hero-arw" />
            </a>
            <a className="hero-link" href="#contact">
              Get in touch
            </a>
          </div>
          <p className="hero-proof">
            2+ years building at Cisco
          </p>
        </div>

        <aside ref={panelRef} className="hero-panel">
          <div className="hero-pbody">
            <p className="hero-intro">
              Hi, I'm <em>{profile.firstName}</em>. I build <em>reliable</em> backend systems, durable workflows and AI-assisted developer tools.
            </p>
            <ul className="hero-traits">
              <li>Distributed systems</li>
              <li>Crash-safe workflows</li>
              <li>RAG and MCP tooling</li>
            </ul>
            <div className="hero-cv">
              <p>Résumé</p>
              <a className="hero-cv-card" href={profile.resumeHref} download="Anish_Devnani_Resume.pdf">
                <span className="hero-cv-tx">
                  <b>
                    {profile.firstName} {profile.lastName}
                  </b>
                  <span>
                    {profile.title} · {profile.company} Systems
                  </span>
                </span>
                <span className="hero-cv-btn">
                  Download résumé
                  <Arrow className="hero-arw" />
                </span>
              </a>
              <a className="hero-cv-view" href={profile.resumeHref} target="_blank" rel="noopener noreferrer">
                View PDF · {profile.location}
              </a>
            </div>
            <div className="hero-pfoot">
              <p className="hero-label">
                <i />
                Open to opportunities
              </p>
              <p className="hero-when">Full-time · Backend / Platform</p>
            </div>
          </div>
        </aside>

        <nav className="hero-pnav" aria-label="Main">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <button className="hero-burger" type="button" aria-label="Open menu" onClick={onMenu}>
            <i />
            <i />
          </button>
        </nav>
      </section>
    </div>
  );
}
