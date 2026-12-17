import { useEffect, useRef } from "react";
import { navLinks, profile } from "../data/content";
import { gsap, reduceMotion, scrollToTop } from "../lib/motion";
import { Arrow } from "./ui";

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer || reduceMotion) return;
    const context = gsap.context(() => {
      gsap.fromTo(footer.querySelector(".ft-in"), { yPercent: -28 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: footer, start: "top bottom", end: "bottom bottom", scrub: true } });
    }, footer);
    return () => context.revert();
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
