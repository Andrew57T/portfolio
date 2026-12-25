import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { Chip } from "@/components/Section";
import { RobotSimEmbed } from "@/components/RobotSimEmbed";
import { btnSecondary, infoCard, linkCard, statTile, textLink } from "@/components/ui";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return { title: p.title, description: p.summary };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const prev = projects.find((q) => q.step === p.step - 1);
  const next = projects.find((q) => q.step === p.step + 1);

  return (
    <article className="mx-auto max-w-3xl px-5 pt-10 pb-20 sm:px-8 sm:pt-14">
      <Link href="/#journey" className={`${textLink} text-sm`}>
        <span aria-hidden="true">←</span> All projects
      </Link>

      <header className="mt-8">
        <p className="font-mono text-xs tracking-wide text-muted uppercase">
          Step {p.step} of {projects.length} · {p.period}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">{p.title}</h1>
        <p className="mt-3 text-muted">{p.context}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Chip>{p.role}</Chip>
          {p.team && <Chip>{p.team}</Chip>}
          {p.award && <Chip tone="warm">{p.award}</Chip>}
        </div>
        <p className="mt-6 text-lg text-pretty">{p.summary}</p>

        <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
          {p.repoUrl && (
            <a href={p.repoUrl} className={btnSecondary}>
              Code on GitHub <span aria-hidden="true">↗</span>
            </a>
          )}
          {p.demoUrl && (
            <a href={p.demoUrl} className={btnSecondary}>
              Live demo <span aria-hidden="true">↗</span>
            </a>
          )}
          {(p.repoNote || p.demoNote) && (
            <span className="text-muted">{[p.repoNote, p.demoNote].filter(Boolean).join(" ")}</span>
          )}
        </div>
      </header>

      {p.metrics.length > 0 && (
        <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {p.metrics.map((m) => (
            <div key={m.label} className={`${statTile} flex flex-col-reverse px-4 py-3`}>
              <dt className="mt-0.5 text-xs text-muted">{m.label}</dt>
              <dd className="text-2xl font-semibold tabular-nums">{m.value}</dd>
            </div>
          ))}
        </dl>
      )}

      <section className="mt-12 space-y-4 text-pretty" aria-label="The story">
        {p.story.map((para) => (
          <p key={para}>{para}</p>
        ))}
      </section>

      {p.images?.some((img) => img.wide) && (
        <div className="relative left-1/2 mt-10 w-screen max-w-5xl -translate-x-1/2 space-y-6 px-5 sm:px-8">
          {p.images
            .filter((img) => img.wide)
            .map((img) => (
              <figure key={img.src}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  sizes="(min-width: 1024px) 60rem, 100vw"
                  className="w-full rounded-xl border border-line shadow-lg shadow-ink/10"
                />
                <figcaption className="mx-auto mt-3 max-w-3xl text-sm text-muted">{img.caption}</figcaption>
              </figure>
            ))}
        </div>
      )}

      {p.images?.some((img) => !img.wide) && (
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {p.images.filter((img) => !img.wide).map((img) => (
            <figure key={img.src}>
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                sizes="(min-width: 640px) 22rem, 100vw"
                className="w-full rounded-xl border border-line object-cover"
              />
              <figcaption className="mt-2 text-sm text-muted">{img.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}

      <section className="mt-12" aria-labelledby="highlights">
        <h2 id="highlights" className="text-xl font-semibold tracking-tight">
          Highlights
        </h2>
        <ul className="mt-4 space-y-2.5">
          {p.highlights.map((h) => (
            <li key={h} className="flex gap-3">
              <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-ink/40" aria-hidden="true" />
              <span className="text-pretty">{h}</span>
            </li>
          ))}
        </ul>
      </section>

      {p.simulator && (
        <section className="mt-14" aria-labelledby="sim-title">
          <h2 id="sim-title" className="text-xl font-semibold tracking-tight">
            {p.simulator.title}
          </h2>
          <div className="mt-3 space-y-3 text-pretty text-muted">
            {p.simulator.body.map((b) => (
              <p key={b}>{b}</p>
            ))}
          </div>
          {/* Wider than the text column so the board and its side panel fit side by side. */}
          <div className="relative left-1/2 mt-6 w-screen max-w-6xl -translate-x-1/2 px-5 sm:px-8">
            <RobotSimEmbed />
          </div>
        </section>
      )}

      {p.deepDive && (
        <section className="mt-12" aria-labelledby="how">
          <h2 id="how" className="text-xl font-semibold tracking-tight">
            How it works
          </h2>
          <div className="mt-4 space-y-8">
            {p.deepDive.map((d) => (
              <div key={d.heading}>
                <h3 className="font-semibold">{d.heading}</h3>
                <div className="mt-2 space-y-3 text-pretty text-muted">
                  {d.body.map((b) => (
                    <p key={b}>{b}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className={`${infoCard} mt-12 p-5`} aria-labelledby="unlocked">
        <h2 id="unlocked" className="text-xs font-semibold tracking-wide text-muted uppercase">
          What this unlocked
        </h2>
        <p className="mt-2 text-pretty">{p.unlocked}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <Chip key={s}>{s}</Chip>
          ))}
        </div>
      </section>

      <nav aria-label="More projects" className="mt-14 grid gap-3 border-t border-line pt-8 sm:grid-cols-2">
        {prev ? (
          <Link href={`/projects/${prev.slug}`} className={linkCard}>
            <span className="block text-xs text-muted">← Step {prev.step}</span>
            <span className="mt-1 block font-medium text-accent">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/projects/${next.slug}`} className={`${linkCard} text-right`}>
            <span className="block text-xs text-muted">Step {next.step} →</span>
            <span className="mt-1 block font-medium text-accent">{next.title}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
