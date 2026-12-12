import type { AnchorHTMLAttributes, ReactNode } from "react";

function ArrowGlyph() {
  return (
    <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Arrow({ className = "arw" }: { className?: string }) {
  return (
    <span className={className} aria-hidden="true">
      <ArrowGlyph />
      <ArrowGlyph />
    </span>
  );
}

type PillProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
  variant?: "ink" | "acc" | "light";
};

function remoteProps(href: string) {
  return href.startsWith("https://") ? { target: "_blank", rel: "noopener noreferrer" } : {};
}

export function PillLink({ href, children, variant = "ink", className = "", ...rest }: PillProps) {
  return (
    <a {...rest} {...remoteProps(href)} href={href} className={`btn btn-${variant} ${className}`}>
      <span>{children}</span>
      <Arrow className="btn-ic" />
    </a>
  );
}

export function TextLink({ href, children, className = "", ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return (
    <a {...rest} {...remoteProps(href)} href={href} className={`tlink ${className}`}>
      {children}
    </a>
  );
}

export function Lines({ lines, as: Tag = "h2", className = "h2", id }: { lines: ReactNode[]; as?: "h2" | "h3" | "p"; className?: string; id?: string }) {
  return (
    <Tag id={id} className={`${className} ln-group`}>
      {lines.map((line, index) => (
        <span className="ln" key={index}>
          <span style={{ transitionDelay: `${index * 80}ms` }}>{line}</span>
        </span>
      ))}
    </Tag>
  );
}
