import { useEffect, useRef, useState } from "react";
import type { IconType } from "react-icons";
import {
  SiCplusplus,
  SiDjango,
  SiDocker,
  SiExpress,
  SiFlask,
  SiGit,
  SiGo,
  SiJavascript,
  SiLangchain,
  SiMongodb,
  SiNodedotjs,
  SiPodman,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiTailwindcss,
} from "react-icons/si";
import { skillGroups } from "../data/content";
import { Lines } from "./ui";

const technologyIcons: Array<{ name: string; icon: IconType }> = [
  { name: "Python", icon: SiPython },
  { name: "Go", icon: SiGo },
  { name: "C++", icon: SiCplusplus },
  { name: "JavaScript", icon: SiJavascript },
  { name: "Django", icon: SiDjango },
  { name: "Flask", icon: SiFlask },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "Express", icon: SiExpress },
  { name: "React", icon: SiReact },
  { name: "Tailwind", icon: SiTailwindcss },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "MongoDB", icon: SiMongodb },
  { name: "Redis", icon: SiRedis },
  { name: "LangChain", icon: SiLangchain },
  { name: "Docker", icon: SiDocker },
  { name: "Podman", icon: SiPodman },
  { name: "Git", icon: SiGit },
];

const groupIcons: IconType[] = [SiGo, SiDjango, SiPostgresql, SiLangchain, SiDocker];

export function Skills() {
  const [active, setActive] = useState(0);
  const panelsRef = useRef<HTMLDivElement>(null);
  const hovering = useRef(false);

  useEffect(() => {
    const panels = panelsRef.current;
    if (!panels) return;
    let timer = 0;
    const start = () => {
      window.clearInterval(timer);
      timer = window.setInterval(() => {
        if (!hovering.current && innerWidth > 900) setActive((current) => (current + 1) % skillGroups.length);
      }, 4200);
    };
    const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : window.clearInterval(timer)), { threshold: 0.3 });
    observer.observe(panels);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  const marquee = [...technologyIcons, ...technologyIcons];

  return (
    <section id="skills" className="sec sec-paper2" aria-labelledby="skills-h">
      <div className="wrap shead">
        <Lines
          id="skills-h"
          lines={[
            <>
              Five things I<sup>({String(skillGroups.length).padStart(2, "0")})</sup>
            </>,
            "work with every day",
          ]}
        />
        <p className="shead-r rv">Languages, frameworks, data stores and the systems vocabulary I use to ship backend work that holds up.</p>
      </div>
      <div className="wrap">
        <div
          ref={panelsRef}
          className="sk-list"
          onPointerLeave={() => {
            hovering.current = false;
          }}
        >
          {skillGroups.map((group, index) => {
            const Icon = groupIcons[index];
            return (
              <article
                key={group.title}
                className="sk-row rv"
                data-on={active === index}
                tabIndex={0}
                onPointerEnter={() => {
                  hovering.current = true;
                  setActive(index);
                }}
                onFocus={() => setActive(index)}
              >
                <span className="mono sk-n">{String(index + 1).padStart(2, "0")}</span>
                <h3>{group.title}</h3>
                <p className="sk-items">
                  {group.items.map((item, itemIndex) => (
                    <span key={item}>
                      {item}
                      {itemIndex < group.items.length - 1 && <i aria-hidden="true"> / </i>}
                    </span>
                  ))}
                </p>
                <Icon className="sk-ic" aria-hidden="true" />
              </article>
            );
          })}
        </div>
      </div>
      <div className="mq rv" aria-label="Technology stack">
        <div className="mq-track">
          {marquee.map(({ name, icon: Icon }, index) => (
            <span key={`${name}-${index}`} className="mq-item" aria-hidden={index >= technologyIcons.length}>
              <Icon aria-hidden="true" />
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
