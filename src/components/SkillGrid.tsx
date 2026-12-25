import Link from "next/link";
import { skillGroups } from "@/content/profile";
import { skillOrigins } from "@/content/projects";

/** Skills that came from somewhere other than a project on this page. */
const otherSources: Record<string, string> = {
  Java: "McGill coursework",
  C: "McGill coursework",
  OCaml: "McGill coursework",
  AWS: "AWS certification",
};

export function SkillGrid() {
  const origins = skillOrigins();
  return (
    <div className="grid gap-8 md:grid-cols-3">
      {skillGroups.map((g) => (
        <div key={g.group}>
          <h3 className="mb-3 text-sm font-semibold">{g.group}</h3>
          <ul className="divide-y divide-line rounded-xl border border-line bg-surface">
            {g.items.map((skill) => {
              const p = origins.get(skill);
              return (
                <li key={skill} className="flex items-baseline justify-between gap-3 px-4 py-2.5">
                  <span className="font-medium">{skill}</span>
                  {p ? (
                    <Link
                      href={`/projects/${p.slug}`}
                      className="shrink-0 rounded-md border border-accent/40 px-2 py-0.5 font-mono text-xs text-accent transition-colors hover:border-accent hover:bg-accent-soft"
                      title={`First used in ${p.title}`}
                    >
                      step {p.step} →
                    </Link>
                  ) : (
                    <span className="shrink-0 text-right text-xs text-muted">{otherSources[skill] ?? ""}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
