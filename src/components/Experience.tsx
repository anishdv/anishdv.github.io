import { education, experience, profile } from "../data/content";
import { Lines, PillLink, TextLink } from "./ui";

const stack = ["Python", "Go", "PostgreSQL", "Redis", "LangChain", "React", "Docker", "Podman"];

export function Experience() {
  return (
    <section id="work" className="sec cv" aria-labelledby="cv-h">
      <div className="wrap shead">
        <Lines id="cv-h" lines={["My résumé"]} />
        <p className="shead-r rv">The short version: professional experience, education and the stack I use, all on one page.</p>
      </div>
      <div className="wrap cv-in">
        <div className="cv-card rv">
          <div>
            <p className="mono">
              {profile.firstName} {profile.lastName}
            </p>
            <p className="cv-role">Software engineer building backend systems, durable workflows and AI-assisted developer tools.</p>
          </div>
          <div className="cv-act">
            <PillLink href={profile.resumeHref} variant="acc" download="Anish_Devnani_Resume.pdf">
              Download résumé
            </PillLink>
            <TextLink href={profile.resumeHref} target="_blank" rel="noopener noreferrer">
              View in browser
            </TextLink>
          </div>
          <p className="mono cv-meta">PDF · {profile.location}</p>
        </div>

        <dl className="cv-list">
          {experience.map((job, index) => (
            <div key={`${job.role}-${job.start}`} className="cv-row rv">
              <dt className="mono">{index === 0 ? "Now" : "Before"}</dt>
              <dd>
                <div className="cv-head">
                  <b>
                    {job.role}, {job.company}
                  </b>
                  <span className="mono">
                    {job.start} – {job.end}
                  </span>
                </div>
                <p>{job.summary}</p>
                <ul className="cv-points">
                  {job.bullets.slice(1, 4).map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
          <div className="cv-row rv">
            <dt className="mono">Education</dt>
            <dd>
              <div className="cv-head">
                <b>{education.degree}</b>
                <span className="mono">{education.dates}</span>
              </div>
              <p>
                {education.school} · {education.grade}
              </p>
            </dd>
          </div>
          <div className="cv-row rv">
            <dt className="mono">School</dt>
            <dd>
              <div className="cv-head">
                <b>{education.prior.label}</b>
                <span className="mono">{education.prior.detail.split(" · ")[1]}</span>
              </div>
              <p>Scored {education.prior.detail.split(" · ")[0]}.</p>
            </dd>
          </div>
          <div className="cv-row rv">
            <dt className="mono">Stack</dt>
            <dd>
              <ul className="cv-tools">
                {stack.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
