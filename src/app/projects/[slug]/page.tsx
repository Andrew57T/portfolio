import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { Chip } from "@/components/Section";
import { RobotSimEmbed } from "@/components/RobotSimEmbed";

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
      <Link href="/#journey" className="text-sm text-muted hover:text-ink">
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
            <a href={p.repoUrl} className="rounded-lg border border-line bg-surface px-4 py-2 font-medium hover:border-ink">
              Code on GitHub
            </a>
          )}
          {p.demoUrl && (
            <a href={p.demoUrl} className="rounded-lg border border-line bg-surface px-4 py-2 font-medium hover:border-ink">
              Live demo
            </a>
          )}
          {(p.repoNote || p.demoNote) && (
            <span className="text-muted">{[p.repoNote, p.demoNote].filter(Boolean).join(" ")}</span>
          )}
        </div>
      </header>

      <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {p.metrics.map((m) => (
          <div key={m.label} className="rounded-xl border border-line bg-surface px-4 py-3">
            <dt className="text-xs text-muted">{m.label}</dt>
            <dd className="mt-0.5 text-2xl font-semibold tabular-nums">{m.value}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-12 space-y-4 text-pretty" aria-label="The story">
        {p.story.map((para) => (
          <p key={para}>{para}</p>
        ))}
      </section>

      {p.images && (
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {p.images.map((img) => (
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
              <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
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

      <section className="mt-12 rounded-xl border border-line bg-surface p-5" aria-labelledby="unlocked">
        <h2 id="unlocked" className="text-xs font-semibold tracking-wide text-accent uppercase">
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
          <Link href={`/projects/${prev.slug}`} className="rounded-xl border border-line p-4 hover:border-accent">
            <span className="block text-xs text-muted">← Step {prev.step}</span>
            <span className="mt-1 block font-medium">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={`/projects/${next.slug}`}
            className="rounded-xl border border-line p-4 text-right hover:border-accent"
          >
            <span className="block text-xs text-muted">Step {next.step} →</span>
            <span className="mt-1 block font-medium">{next.title}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
