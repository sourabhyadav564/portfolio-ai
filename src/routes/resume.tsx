import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Github, Linkedin, Mail, MapPin, Phone, Printer } from "lucide-react";
import { achievement, education, experience, profile, projects, skills } from "@/data/portfolio";

export const Route = createFileRoute("/resume")({
  component: ResumePage,
  head: () => ({
    meta: [
      { title: `Resume — ${profile.name}` },
      {
        name: "description",
        content: `Resume of ${profile.name}, ${profile.title} based in ${profile.location}.`,
      },
      { name: "robots", content: "index, follow" },
    ],
  }),
});

function ResumePage() {
  return (
    <div className="min-h-screen bg-background px-6 py-10 print:py-0">
      <div className="no-print mx-auto mb-8 flex max-w-3xl flex-wrap items-center justify-between gap-3">
        <Link
          to="/"
          className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
          Back to portfolio
        </Link>
        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
        >
          <Printer className="size-4" /> Print / Save as PDF
        </button>
      </div>

      <article className="print-tight mx-auto max-w-3xl">
        <header className="border-b border-border pb-6">
          <h1 className="text-3xl font-semibold">{profile.name}</h1>
          <p className="mt-1 text-primary">{profile.title}</p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5" /> {profile.location}
            </span>
            <a className="inline-flex items-center gap-1.5" href={`mailto:${profile.email}`}>
              <Mail className="size-3.5" /> {profile.email}
            </a>
            <a
              className="inline-flex items-center gap-1.5"
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
            >
              <Phone className="size-3.5" /> {profile.phone}
            </a>
            <a className="inline-flex items-center gap-1.5" href={profile.github}>
              <Github className="size-3.5" /> {profile.githubLabel}
            </a>
            <a className="inline-flex items-center gap-1.5" href={profile.linkedin}>
              <Linkedin className="size-3.5" /> {profile.linkedinLabel}
            </a>
          </div>
        </header>

        <ResumeSection title="Summary">
          <p className="text-sm leading-relaxed text-muted-foreground">{profile.summary}</p>
        </ResumeSection>

        <ResumeSection title="Experience">
          <div className="space-y-6">
            {experience.map((job) => (
              <div key={job.company}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold">
                    {job.role} · {job.company}
                  </h3>
                  <span className="font-mono text-xs text-muted-foreground">{job.period}</span>
                </div>
                <ul className="mt-2 space-y-1.5">
                  {job.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex gap-2 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span className="mt-1.5 size-1 shrink-0 rounded-full bg-primary" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </ResumeSection>

        <ResumeSection title="Projects">
          <div className="space-y-4">
            {projects.map((p) => (
              <div key={p.name}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold">
                    {p.name}
                    {p.link && (
                      <a href={p.link} className="ml-2 font-mono text-xs text-primary">
                        {p.linkLabel}
                      </a>
                    )}
                  </h3>
                  <span className="font-mono text-xs text-muted-foreground">{p.year}</span>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.blurb}</p>
                <p className="mt-1 font-mono text-xs text-muted-foreground">{p.tags.join(" · ")}</p>
              </div>
            ))}
          </div>
        </ResumeSection>

        <ResumeSection title="Skills">
          <dl className="grid gap-2 sm:grid-cols-2">
            {skills.map((group) => (
              <div key={group.category} className="text-sm">
                <dt className="font-medium">{group.category}</dt>
                <dd className="text-muted-foreground">{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </ResumeSection>

        <ResumeSection title="Education">
          <p className="text-sm font-medium">{education.degree}</p>
          <p className="text-sm text-muted-foreground">
            {education.school} · {education.period}
          </p>
        </ResumeSection>

        <ResumeSection title="Achievements">
          <p className="text-sm font-medium">{achievement.title}</p>
          <p className="text-sm leading-relaxed text-muted-foreground">{achievement.body}</p>
        </ResumeSection>
      </article>
    </div>
  );
}

function ResumeSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8 break-inside-avoid">
      <h2 className="eyebrow mb-3">{title}</h2>
      {children}
    </section>
  );
}
