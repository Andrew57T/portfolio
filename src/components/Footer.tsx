import { profile } from "@/content/profile";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          {profile.name} · {profile.location}
        </p>
        <p className="flex gap-4">
          <a href={profile.github} className="text-accent hover:underline">
            GitHub
          </a>
          <a href={profile.linkedin} className="text-accent hover:underline">
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} className="text-accent hover:underline">
            Email
          </a>
        </p>
      </div>
    </footer>
  );
}
