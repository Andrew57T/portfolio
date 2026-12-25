import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { Section } from "@/components/Section";
import { Timeline } from "@/components/Timeline";
import { SkillGrid } from "@/components/SkillGrid";
import { btnPrimary, btnSecondary, infoCard, linkCard } from "@/components/ui";

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-5 sm:px-8">
      {/* Hero */}
      <section className="pt-16 pb-12 sm:pt-24 sm:pb-16" aria-labelledby="hero-title">
        <p className="font-mono text-xs tracking-widest text-muted uppercase">{profile.location}</p>
        <h1 id="hero-title" className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
          {profile.name}
        </h1>
        <p className="mt-4 max-w-xl text-lg text-pretty text-muted sm:text-xl">
          Software Engineering (Co-op) student at McGill, class of 2029. I&apos;ve written code for an autonomous
          robot, a fine-tuned language model and a fintech app that placed second at McGill&apos;s largest engineering hackathon.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#journey" className={btnPrimary}>
            See the projects
          </a>
          <a href={profile.cv} className={btnSecondary}>
            Résumé (PDF)
          </a>
          <a href="#contact" className={btnSecondary}>
            Contact
          </a>
        </div>
      </section>

      {/* About */}
      <Section id="about" eyebrow="About" title="From a matrix calculator to a robot">
        <div className="grid gap-10 md:grid-cols-[1fr_18rem]">
          <div className="space-y-4 text-pretty">
            {profile.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl className="space-y-4 text-sm">
            {profile.education.map((e) => (
              <div key={e.school} className={`${infoCard} p-4`}>
                <dt className="font-semibold">{e.school}</dt>
                <dd className="mt-1 text-muted">
                  {e.degree}
                  <br />
                  <span className="font-mono text-xs">{e.period}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {/* Journey */}
      <Section
        id="journey"
        eyebrow="Journey"
        title="Four projects, in the order I built them"
        intro={<p>Each one needed something the one before it taught me. The grey tags show the skills each step added.</p>}
      >
        <Timeline projects={projects} />
      </Section>

      {/* Skills */}
      <Section
        id="skills"
        eyebrow="Skills"
        title="What I work with"
        intro={<p>Each skill links to the step where I first used it on a real project.</p>}
      >
        <SkillGrid />
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {profile.extras.map((x) => (
            <div key={x.title} className={`${infoCard} p-5`}>
              <p className="font-mono text-xs text-muted">{x.period}</p>
              <h3 className="mt-1 font-semibold">{x.title}</h3>
              <p className="mt-2 text-sm text-pretty text-muted">{x.detail}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Résumé */}
      <Section id="resume" eyebrow="Résumé" title="The one-page version">
        <div className={`${infoCard} flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between`}>
          <p className="max-w-lg text-pretty text-muted">
            Education, projects, skills and certifications on one page, as a PDF.
          </p>
          <div className="flex shrink-0 gap-3">
            <a href={profile.cv} target="_blank" rel="noopener" className={btnPrimary}>
              View
            </a>
            <a href={profile.cv} download className={btnSecondary}>
              Download
            </a>
          </div>
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" eyebrow="Contact" title="Get in touch">
        <p className="max-w-xl text-pretty text-muted">
          I&apos;m happy to talk about co-op roles, internships or any of the projects above.
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-3">
          {[
            { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
            { label: "LinkedIn", value: profile.name, href: profile.linkedin },
            { label: "GitHub", value: "Andrew57T", href: profile.github },
          ].map((c) => (
            <li key={c.label}>
              <a href={c.href} className={linkCard}>
                <span className="flex items-center justify-between text-xs text-muted">
                  {c.label}
                  <span aria-hidden="true" className="text-accent transition-transform group-hover:translate-x-0.5">
                    ↗
                  </span>
                </span>
                <span className="mt-1 block font-medium break-all text-accent">{c.value}</span>
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
