import { useEffect, useState } from "react";
import { profile } from "../data/content";
import { Lines, PillLink, TextLink } from "./ui";

function formatClock() {
  const now = new Date();
  const day = now.toLocaleDateString("en-GB", { weekday: "long", timeZone: "Asia/Kolkata" });
  const time = now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" });
  return `${day}, ${time} IST`;
}

export function Closing() {
  const [clock, setClock] = useState("");
  const [grin, setGrin] = useState(false);

  useEffect(() => {
    const update = () => setClock(formatClock());
    const first = window.setTimeout(update, 0);
    const timer = window.setInterval(update, 15000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(timer);
    };
  }, []);

  return (
    <section id="contact" className="closing" aria-labelledby="cta-h">
      <div className="wrap cl-grid">
        <div className="cl-t">
          <Lines id="cta-h" lines={["Have a backend problem", "worth solving?", <em key="em">Let's talk.</em>]} />
          <div className="cl-row rv">
            <PillLink
              href={`mailto:${profile.email}`}
              variant="acc"
              onPointerEnter={() => setGrin(true)}
              onPointerLeave={() => setGrin(false)}
              onFocus={() => setGrin(true)}
              onBlur={() => setGrin(false)}
            >
              Write to me
            </PillLink>
            <TextLink href={profile.linkedin}>LinkedIn</TextLink>
            <TextLink href={profile.github}>GitHub</TextLink>
          </div>
          <p className="cl-meta mono rv">
            <span className="live" />
            <b>Open to opportunities</b>
            <br />
            {profile.location} · {clock || "IST"}
          </p>
        </div>
        <div className="cl-i rv" data-grin={grin}>
          <img src={profile.images.photo} alt={`${profile.firstName} ${profile.lastName}`} width={800} height={800} loading="lazy" />
          <img className="cl-alt" src={profile.images.illustration} alt="" aria-hidden="true" width={896} height={1200} loading="lazy" />
          <span className="cl-note mono">{grin ? "Say hi" : `${profile.firstName} · ${profile.location}`}</span>
        </div>
      </div>
    </section>
  );
}
