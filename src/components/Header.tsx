import { useEffect, useState } from "react";
import { navLinks, profile } from "../data/content";
import { getLenis } from "../lib/motion";
import { PillLink } from "./ui";

export function Header({ menuOpen, setMenuOpen }: { menuOpen: boolean; setMenuOpen: (open: boolean) => void }) {
  const [past, setPast] = useState(false);
  const [overFooter, setOverFooter] = useState(false);

  useEffect(() => {
    const update = () => {
      const hero = document.querySelector(".hero");
      const footer = document.querySelector(".ft");
      setPast(Boolean(hero && hero.getBoundingClientRect().bottom < 90));
      setOverFooter(Boolean(footer && footer.getBoundingClientRect().top < 96));
    };
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    const lenis = getLenis();
    if (menuOpen) lenis?.stop();
    else lenis?.start();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [menuOpen, setMenuOpen]);

  const visible = (past && !overFooter) || menuOpen;

  return (
    <>
      <header className={`hd ${visible ? "show" : ""} ${menuOpen ? "menu-on" : ""}`}>
        <div className="wrap hd-in">
          <a className="logo" href="#top" onClick={() => setMenuOpen(false)}>
            <img className="logo-av" src={profile.images.avatar} alt="" width={30} height={30} />
            {profile.firstName} {profile.lastName}
          </a>
          <nav className="nav" aria-label="Sections">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <PillLink href={profile.resumeHref} download="Anish_Devnani_Resume.pdf" variant="acc" className="btn-sm hd-btn">
            Résumé
          </PillLink>
          <button
            className="burger"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mnav"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span>{menuOpen ? "Close" : "Menu"}</span>
            <span className="burger-ic" aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
      </header>

      <div id="mnav" className={`mnav ${menuOpen ? "open" : ""}`} aria-hidden={!menuOpen} inert={!menuOpen}>
        <div className="wrap mnav-in">
          <nav aria-label="Menu">
            {[{ href: "#top", label: "Home" }, ...navLinks].map((link, index) => (
              <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)} style={{ transitionDelay: `${0.12 + index * 0.05}s` }}>
                <span className="mono">0{index + 1}</span>
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mnav-foot">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
