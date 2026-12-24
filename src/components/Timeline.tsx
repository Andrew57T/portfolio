import Link from "next/link";
import type { Project } from "@/content/projects";
import { Chip } from "./Section";

export function Timeline({ projects }: { projects: Project[] }) {
  return (
    <ol className="relative">
      {projects.map((p, i) => (
        <TimelineItem key={p.slug} project={p} last={i === projects.length - 1} />
      ))}
    </ol>
  );
}

function TimelineItem({ project: p, last }: { project: Project; last: boolean }) {
  return (
    <li className="relative grid grid-cols-[2.5rem_1fr] gap-x-4 sm:grid-cols-[3rem_1fr] sm:gap-x-6">
      {/* rail */}
      <div className="relative flex justify-center" aria-hidden="true">
        {!last && <span className="absolute top-10 bottom-0 w-px bg-line" />}
        <span className="relative z-10 mt-1 flex size-9 items-center justify-center rounded-full border border-line bg-surface font-mono text-sm font-semibold sm:size-10">
          {p.step}
        </span>
      </div>

      <article className={last ? "pb-0" : "pb-12 sm:pb-14"}>
        <p className="font-mono text-xs tracking-wide text-muted uppercase">
          {p.period} · {p.context}
        </p>
        <h3 className="mt-1.5 text-xl font-semibold tracking-tight sm:text-2xl">
          <Link href={`/projects/${p.slug}`} className="hover:text-accent">
            {p.title}
          </Link>
        </h3>
        <div className="mt-2 flex flex-wrap gap-2">
          <Chip>{p.role}</Chip>
          {p.team && <Chip>{p.team}</Chip>}
          {p.award && <Chip tone="warm">{p.award}</Chip>}
        </div>
        <p className="mt-3 max-w-2xl text-pretty">{p.summary}</p>

        <dl className="mt-5 grid max-w-2xl grid-cols-3 gap-3">
          {p.metrics.slice(0, 3).map((m) => (
            <div key={m.label} className="rounded-lg border border-line bg-surface px-3 py-2.5">
              <dt className="sr-only">{m.label}</dt>
              <dd>
                <span className="block text-lg font-semibold tabular-nums sm:text-xl">{m.value}</span>
                <span className="block text-xs text-muted">{m.label}</span>
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-5 max-w-2xl border-l-2 border-accent pl-4">
          <p className="text-xs font-semibold tracking-wide text-accent uppercase">What this unlocked</p>
          <p className="mt-1 text-pretty">{p.unlocked}</p>
          <p className="mt-2 flex flex-wrap gap-1.5" aria-label="New skills">
            {p.skillsGained.map((s) => (
              <Chip key={s} tone="accent">
                + {s}
              </Chip>
            ))}
          </p>
        </div>

        <Link
          href={`/projects/${p.slug}`}
          className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
        >
          Read the full story <span aria-hidden="true">→</span>
        </Link>
      </article>
    </li>
  );
}
