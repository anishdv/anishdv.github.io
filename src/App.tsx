import { useCallback, useEffect, useState } from "react";
import { Closing } from "./components/Closing";
import { Cursor } from "./components/Cursor";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Intro } from "./components/Intro";
import { Loader } from "./components/Loader";
import { Projects } from "./components/Projects";
import { Recognition } from "./components/Recognition";
import { Skills } from "./components/Skills";
import { getLenis, initSmoothScroll, reduceMotion, ScrollTrigger, startReveals } from "./lib/motion";

function shouldShowLoader() {
  if (reduceMotion) return false;
  try {
    return sessionStorage.getItem("ad-visited") !== "1";
  } catch {
    return true;
  }
}

export default function App() {
  const [showLoader, setShowLoader] = useState(shouldShowLoader);
  const [ready, setReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const lenis = initSmoothScroll();
    if (showLoader) {
      window.scrollTo(0, 0);
      lenis?.stop();
      return;
    }
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled) setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, [showLoader]);

  useEffect(() => {
    if (!ready) return;
    getLenis()?.start();
    ScrollTrigger.refresh();
    return startReveals();
  }, [ready]);

  const finishLoader = useCallback(() => {
    setShowLoader(false);
    setReady(true);
  }, []);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      {showLoader && <Loader onDone={finishLoader} />}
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
