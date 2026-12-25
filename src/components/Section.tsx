import type { ReactNode } from "react";

export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-title` : undefined} className="py-16 sm:py-20">
      <div className="mb-10 max-w-2xl">
        {eyebrow && (
          <p className="mb-2 font-mono text-xs tracking-widest text-muted uppercase">{eyebrow}</p>
        )}
        <h2 id={id ? `${id}-title` : undefined} className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {title}
        </h2>
        {intro && <div className="mt-3 text-muted">{intro}</div>}
      </div>
      {children}
    </section>
  );
}

/** A static label (never clickable, so never blue). */
export function Chip({ children, tone = "plain" }: { children: ReactNode; tone?: "plain" | "strong" | "warm" }) {
  const tones = {
    plain: "bg-ink/[0.06] text-muted",
    strong: "bg-ink/[0.08] text-ink",
    warm: "bg-warm-soft text-warm",
  };
  return <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ${tones[tone]}`}>{children}</span>;
}
