import { useEffect, useState } from "react";
import { Closing } from "./components/Closing";
import { Cursor } from "./components/Cursor";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Intro } from "./components/Intro";
import { Projects } from "./components/Projects";
import { Recognition } from "./components/Recognition";
import { Skills } from "./components/Skills";
import { getLenis, initSmoothScroll, ScrollTrigger, startReveals } from "./lib/motion";

export default function App() {
  const [ready, setReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    initSmoothScroll();
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled) setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    getLenis()?.start();
    ScrollTrigger.refresh();
    return startReveals();
  }, [ready]);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Cursor />
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main id="main">
        <span id="top" />
        <Hero ready={ready} onMenu={() => setMenuOpen(true)} />
        <Intro />
        <Experience />
        <Projects />
        <Skills />
        <Recognition />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
