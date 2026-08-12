import type { ReactNode } from "react";
import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { toast } from "sonner";
import {
  ArrowDown,
  ArrowUpRight,
  FileText,
  Github,
  GraduationCap,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Trophy,
} from "lucide-react";
import { Nav } from "@/components/portfolio/Nav";
import { Reveal, Section } from "@/components/portfolio/Reveal";
import { Backdrop, SpotlightCard } from "@/components/portfolio/Backdrop";
import { TechMarquee } from "@/components/portfolio/TechMarquee";
import { Stats } from "@/components/portfolio/Stats";
import { Typewriter } from "@/components/portfolio/Typewriter";
import { CursorGlow } from "@/components/portfolio/CursorGlow";
import { BackToTop, ScrollProgress } from "@/components/portfolio/ScrollProgress";
import {
  achievement,
  education,
  experience,
  profile,
  projects,
  roles,
  services,
  skills,
} from "@/data/portfolio";

const description =
  "Sourabh Yadav — Full Stack Web Developer in Gurugram, India. 4+ years building React/Next.js frontends, Node.js and Spring Boot backends, and AI/LLM-powered product features.";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Sourabh Yadav — Full Stack Web Developer" },
      { name: "description", content: description },
      { property: "og:title", content: "Sourabh Yadav — Full Stack Web Developer" },
      { property: "og:description", content: description },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: profile.name,
          jobTitle: profile.title,
          email: `mailto:${profile.email}`,
          telephone: profile.phone,
          address: { "@type": "PostalAddress", addressLocality: "Gurugram", addressCountry: "IN" },
          knowsAbout: skills.flatMap((s) => s.items),
          alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
          sameAs: [profile.github, profile.linkedin],
        }),
      },
    ],
  }),
});

function Index() {
  return (
    <div id="top" className="relative min-h-screen">
      <ScrollProgress />
      <Backdrop />
      <CursorGlow />
      <Nav />
      <Hero />
      <TechMarquee />
      <Stats />
      <About />
      <Services />
      <Experience />
      <Projects />
      <Skills />
      <Achievements />
      <Contact />
      <Footer />
      <BackToTop />
    </div>
  );
}

/* ---------------------------------- Hero ---------------------------------- */

function Hero() {
  return (
    <section className="relative px-6 pt-36 pb-16 md:pt-44 md:pb-20">
      <div className="relative mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center gap-3"
        >
          <span className="pill pill-hover gap-2 font-mono">
            <span className="pulse-dot size-1.5 rounded-full bg-primary" />
            Available for work
          </span>
          <span className="pill font-mono text-muted-foreground">
            <MapPin className="me-1.5 size-3" /> {profile.location}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="shimmer-title mt-6 text-5xl font-semibold leading-[1.05] md:text-7xl"
        >
          {profile.name}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.14 }}
          className="mt-4 font-mono text-base text-primary md:text-lg"
        >
          <Typewriter words={roles} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground"
        >
          {profile.pitch}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.26 }}
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          <motion.div whileHover={{ y: -3, scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Link
              to="/resume"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-[0_18px_40px_-24px_var(--accent-glow)]"
            >
              <FileText className="size-4" /> Resume
            </Link>
          </motion.div>
          {[
            { href: profile.github, label: "GitHub", Icon: Github },
            { href: profile.linkedin, label: "LinkedIn", Icon: Linkedin },
            { href: `mailto:${profile.email}`, label: "Email", Icon: Mail },
          ].map(({ href, label, Icon }) => (
            <motion.a
              key={label}
              whileHover={{ y: -3, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-primary/50 hover:bg-secondary"
            >
              <Icon className="size-4 transition-colors group-hover:text-primary" /> {label}
            </motion.a>
          ))}
        </motion.div>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-14 inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-primary"
        >
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="grid size-7 place-items-center rounded-full border border-border"
          >
            <ArrowDown className="size-3.5" />
          </motion.span>
          Scroll to explore
        </motion.a>
      </div>
    </section>
  );
}

/* ---------------------------------- About --------------------------------- */

function About() {
  return (
    <Section id="about" eyebrow="About" title="Ships the whole thing, not just a slice.">
      <div className="grid gap-8 md:grid-cols-[1.5fr_1fr]">
        <Reveal>
          <p className="text-lg leading-relaxed text-muted-foreground">{profile.summary}</p>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Most of my work has been on small teams where the person who designs the API also writes
            the migration, wires the UI and watches the rollout. I like that scope — it keeps
            decisions honest, because you live with every one of them.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <SpotlightCard className="h-full p-5">
            <div className="flex items-center gap-3">
              <span className="float-soft grid size-10 place-items-center rounded-xl bg-primary/15 text-primary">
                <GraduationCap className="size-5" />
              </span>
              <p className="eyebrow">Education</p>
            </div>
            <p className="mt-4 font-medium">{education.degree}</p>
            <p className="mt-1 text-sm text-muted-foreground">{education.school}</p>
            <p className="mt-3 font-mono text-xs text-primary">{education.period}</p>
          </SpotlightCard>
        </Reveal>
      </div>
    </Section>
  );
}

/* -------------------------------- Services -------------------------------- */

function Services() {
  return (
    <Section id="services" eyebrow="What I do" title="Four things, done properly">
      <div className="grid gap-6 md:grid-cols-2">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.07}>
            <SpotlightCard className="group h-full p-6">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-lg font-semibold">{s.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {s.points.map((p) => (
                  <span key={p} className="pill pill-hover font-mono text-xs">
                    {p}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------- Experience ------------------------------- */

function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've built things">
      <div className="timeline-rail space-y-6 ps-8">
        {experience.map((job, i) => (
          <Reveal key={job.company} delay={i * 0.08}>
            <div className="relative">
              <motion.span
                className="timeline-dot -ms-8"
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.4, delay: 0.1 }}
              />
              <SpotlightCard className="p-6 md:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-semibold">{job.company}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{job.role}</p>
                  </div>
                  <span className="pill font-mono text-xs text-primary">{job.period}</span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{job.summary}</p>

                <ul className="mt-5 space-y-2.5">
                  {job.bullets.map((b, bi) => (
                    <motion.li
                      key={b}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ duration: 0.45, delay: bi * 0.06 }}
                      className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                      {b}
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-5">
                  {job.stack.map((t) => (
                    <span key={t} className="pill pill-hover font-mono text-xs">
                      {t}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* -------------------------------- Projects -------------------------------- */

/** Only wraps the card in a link when the project actually has one. */
function ProjectShell({ link, children }: { link: string | null; children: ReactNode }) {
  if (!link) return <>{children}</>;
  return (
    <a
      href={link}
      target="_blank"
      rel="noreferrer"
      className="block rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {children}
    </a>
  );
}

function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Selected work">
      <div className="space-y-6">
        {projects.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.06}>
            <ProjectShell link={p.link}>
              <SpotlightCard className="group p-6 md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="float-soft grid size-10 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary">
                      <Sparkles className="size-5" />
                    </span>
                    <div>
                      <h3 className="text-xl font-semibold">{p.name}</h3>
                      <p className="font-mono text-xs text-muted-foreground">{p.linkLabel}</p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <span className="hidden font-mono text-xs text-muted-foreground sm:inline">
                      {p.year}
                    </span>
                    {p.link && (
                      <ArrowUpRight className="size-5 text-primary transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                    )}
                  </div>
                </div>

                <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {p.blurb}
                </p>
                <p className="mt-2 font-mono text-xs text-primary">{p.role}</p>

                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {p.highlights.map((h, hi) => (
                    <motion.li
                      key={h}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ duration: 0.45, delay: hi * 0.06 }}
                      className="flex gap-2.5 text-sm text-muted-foreground"
                    >
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
                      {h}
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="pill pill-hover">
                      {t}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </ProjectShell>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* --------------------------------- Skills --------------------------------- */

function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="Toolkit">
      <div className="grid gap-6 sm:grid-cols-2">
        {skills.map((group, i) => (
          <Reveal key={group.category} delay={i * 0.05}>
            <SpotlightCard className="h-full p-5">
              <div className="flex items-center justify-between">
                <p className="eyebrow">{group.category}</p>
                <span className="font-mono text-xs text-muted-foreground">
                  {group.items.length}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((s, si) => (
                  <motion.span
                    key={s}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.35, delay: si * 0.04 }}
                    className="pill pill-hover"
                  >
                    {s}
                  </motion.span>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------ Achievements ------------------------------ */

function Achievements() {
  return (
    <Section id="achievements" eyebrow="Achievements" title="Recognition">
      <Reveal>
        <SpotlightCard className="flex gap-5 p-6 md:p-8">
          <div className="float-soft grid size-11 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
            <Trophy className="size-5" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">{achievement.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{achievement.body}</p>
          </div>
        </SpotlightCard>
      </Reveal>
    </Section>
  );
}

/* --------------------------------- Contact -------------------------------- */

function ContactForm() {
  const [sending, setSending] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const name = String(data.get("name") ?? "").trim();
        const email = String(data.get("email") ?? "").trim();
        const message = String(data.get("message") ?? "").trim();
        if (!name || !email || !message) return;

        setSending(true);
        const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
        const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
        window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
        toast.success("Opening your email client", {
          description: `If nothing happens, write to ${profile.email} directly.`,
        });
        // The mailto handoff leaves the page intact, so restore the button.
        setTimeout(() => setSending(false), 1500);
      }}
      className="space-y-3"
    >
      <input required name="name" autoComplete="name" placeholder="Your name" className="field" />
      <input
        required
        type="email"
        name="email"
        autoComplete="email"
        placeholder="Your email"
        className="field"
      />
      <textarea
        required
        name="message"
        rows={4}
        placeholder="What are you building?"
        className="field resize-none"
      />
      <motion.button
        whileHover={{ y: -2, scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        type="submit"
        disabled={sending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground disabled:opacity-70"
      >
        {sending && <Loader2 className="size-4 animate-spin" />}
        {sending ? "Opening email…" : "Send message"}
      </motion.button>
      <p className="text-center text-xs text-muted-foreground">
        This opens your mail app with the message pre-filled — nothing is stored here.
      </p>
    </form>
  );
}

function Contact() {
  const channels = [
    { href: `mailto:${profile.email}`, Icon: Mail, label: profile.email },
    { href: `tel:${profile.phone.replace(/\s/g, "")}`, Icon: Phone, label: profile.phone },
    { href: profile.github, Icon: Github, label: profile.githubLabel },
    { href: profile.linkedin, Icon: Linkedin, label: profile.linkedinLabel },
  ];

  return (
    <Section id="contact" eyebrow="Contact" title="Let's build something">
      <Reveal>
        <div className="grid gap-6 md:grid-cols-2">
          <SpotlightCard className="flex flex-col p-6">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Open to full stack and AI-product engineering work — contract or full-time. The
              fastest way to reach me is email; I usually reply within a day.
            </p>
            <div className="mt-6 space-y-3 text-sm">
              {channels.map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group flex items-center gap-3 transition-transform duration-200 hover:translate-x-1 hover:text-primary"
                >
                  <span className="grid size-8 place-items-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                    <Icon className="size-4" />
                  </span>
                  <span className="underline-sweep">{label}</span>
                </a>
              ))}
            </div>
            <div className="mt-auto flex items-center gap-2 pt-6 font-mono text-xs text-muted-foreground">
              <span className="pulse-dot size-1.5 rounded-full bg-primary" />
              Currently available for new work
            </div>
          </SpotlightCard>

          <SpotlightCard className="p-6">
            <ContactForm />
          </SpotlightCard>
        </div>
      </Reveal>
    </Section>
  );
}

/* --------------------------------- Footer --------------------------------- */

function Footer() {
  return (
    <footer className="border-t border-border px-6 py-10">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground">
        <span>
          © {new Date().getFullYear()} {profile.name} · Built with React, TanStack Start and
          Tailwind
        </span>
        <div className="flex items-center gap-4">
          <Link to="/resume" className="underline-sweep transition-colors hover:text-primary">
            Resume
          </Link>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="underline-sweep transition-colors hover:text-primary"
          >
            GitHub
          </a>
          <a href="#top" className="underline-sweep transition-colors hover:text-primary">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
