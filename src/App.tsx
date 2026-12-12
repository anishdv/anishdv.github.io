import { useEffect, useState } from "react";
import { Cursor } from "./components/Cursor";
import { Hero } from "./components/Hero";
import { getLenis, initSmoothScroll, ScrollTrigger, startReveals } from "./lib/motion";

export default function App() {
  const [ready, setReady] = useState(false);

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
      <main id="main">
        <span id="top" />
        <Hero ready={ready} onMenu={() => {}} />
      </main>
    </>
  );
}
