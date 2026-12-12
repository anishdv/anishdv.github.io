import type { IconType } from "react-icons";
import { SiGo, SiLangchain, SiPostgresql, SiPython, SiReact } from "react-icons/si";
import { Lines } from "./ui";

const platforms: Array<{ name: string; icon: IconType; use: string }> = [
  { name: "Go", icon: SiGo, use: "Chronicle" },
  { name: "Python", icon: SiPython, use: "Violet" },
  { name: "PostgreSQL", icon: SiPostgresql, use: "Workflows" },
  { name: "LangChain", icon: SiLangchain, use: "RAG bot" },
  { name: "React", icon: SiReact, use: "Moviease" },
];

export function Intro() {
  return (
    <section className="intro" aria-labelledby="intro-h">
      <div className="wrap">
        <Lines
          id="intro-h"
          className="stmt"
          lines={[
            "Good software is invisible",
            "until it breaks. I build",
            <span key="l3">
              the kind that <span className="dim">keeps running</span>
            </span>,
            <span key="l4" className="dim">
              when everything else doesn't.
            </span>,
          ]}
        />
        <div className="plats rv" aria-label="Technologies I build with">
          {platforms.map(({ name, icon: Icon, use }) => (
            <div key={name} className="plat">
              <Icon aria-hidden="true" />
              {name}
              <span>{use}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
