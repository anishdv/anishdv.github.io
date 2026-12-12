import { useEffect, useRef } from "react";
import { profile, projects } from "../data/content";
import { gsap, ScrollTrigger } from "../lib/motion";
import { Lines, PillLink } from "./ui";

function ChronicleArt() {
  const states = ["PENDING", "CLAIMED", "RUNNING", "COMPLETED"];
  return (
    <svg viewBox="0 0 400 500" className="art-svg" aria-hidden="true">
      {Array.from({ length: 9 }, (_, row) => (
        <g key={row} transform={`translate(0 ${60 + row * 44})`}>
          <rect x={40 + (row % 3) * 26} y="0" width={130 + ((row * 37) % 140)} height="18" rx="9" className="art-bar" style={{ animationDelay: `${row * 0.22}s` }} />
          <circle cx="360" cy="9" r="5" className="art-dot" style={{ animationDelay: `${row * 0.22}s` }} />
        </g>
      ))}
      {states.map((state, index) => (
        <text key={state} x={40 + index * 84} y="30" className="art-label">
          {state}
        </text>
      ))}
    </svg>
  );
}

function MovieaseArt() {
  return (
    <svg viewBox="0 0 400 500" className="art-svg" aria-hidden="true">
      <path d="M60 70 Q200 30 340 70" className="art-screen" />
      {Array.from({ length: 8 }, (_, row) =>
        Array.from({ length: 10 }, (_, col) => {
          const booked = (row * 7 + col * 3) % 5 === 0;
          return (
            <rect
              key={`${row}-${col}`}
              x={62 + col * 28}
              y={130 + row * 36}
              width="20"
              height="20"
              rx="6"
              className={booked ? "art-seat booked" : "art-seat"}
              style={{ animationDelay: `${(row + col) * 0.08}s` }}
            />
          );
        }),
      )}
    </svg>
  );
}

export function Projects() {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const media = gsap.matchMedia();
    media.add("(min-width: 1001px) and (prefers-reduced-motion: no-preference)", () => {
      const cards = [...list.querySelectorAll<HTMLElement>(".wkc")];
      cards.forEach((card, index) => {
        const next = cards[index + 1];
        if (!next) return;
        const trigger = { trigger: next, start: "top bottom", end: "top 96px", scrub: true };
        gsap.to(card.querySelector(".wkc-in"), { scale: 0.93, ease: "none", scrollTrigger: trigger });
        gsap.to(card.querySelector(".wkc-dim"), { opacity: 0.55, ease: "none", scrollTrigger: { ...trigger } });
      });
      ScrollTrigger.refresh();
    });
    return () => media.revert();
  }, []);

  return (
    <section id="projects" className="sec" aria-labelledby="projects-h">
      <div className="wrap shead">
        <Lines
          id="projects-h"
          lines={[
            <>
              Selected projects<sup>({String(projects.length).padStart(2, "0")})</sup>
            </>,
          ]}
        />
        <p className="shead-r rv">Systems I built end to end: a crash-safe workflow engine and a full-stack booking platform.</p>
      </div>
      <div ref={listRef} className="wrap wkl">
        {projects.map((project, index) => (
          <article key={project.name} className="wkc">
            <div className="wkc-in">
              <div className="wkc-dim" aria-hidden="true" />
              <div className="wkc-tx">
                <div>
                  <div className="wkc-top mono">
                    <span>
                      {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                    </span>
                    <span>{project.year}</span>
                  </div>
                  <h3>{project.name}</h3>
                  <p className="wkc-sec mono">{project.kicker}</p>
                  <p className="wkc-desc">{project.summary}</p>
                  <ul className="wkc-tags">
                    {project.stack.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </div>
                <div className="wkc-bot">
                  <div className="wkc-res">
                    <b>{project.result.value}</b>
                    <span className="mono">{project.result.label}</span>
                  </div>
                  <PillLink href={profile.github} variant={index % 2 ? "light" : "ink"}>
                    View on GitHub
                  </PillLink>
                </div>
              </div>
              <a className={`wkc-img art-${project.diagram}`} href={profile.github} target="_blank" rel="noopener noreferrer" data-cur="GitHub" aria-label={`${project.name} on GitHub`}>
                {project.diagram === "chronicle" ? <ChronicleArt /> : <MovieaseArt />}
                <span className="wkc-letter" aria-hidden="true">
                  {project.name}
                </span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
