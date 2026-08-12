const rowOne = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Spring Boot",
  "Java",
  "PostgreSQL",
  "MongoDB",
];

const rowTwo = [
  "OpenAI API",
  "Prompt Engineering",
  "RAG Pipelines",
  "Vector DBs",
  "LangChain",
  "WebSockets",
  "Docker",
  "AWS",
  "CI/CD",
];

function Row({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  return (
    // Each item carries its own trailing margin (rather than a flex `gap`) so the
    // duplicated half is exactly 50% of the track and the loop has no visible seam.
    <div className={`marquee-track ${reverse ? "marquee-reverse" : ""}`}>
      {[0, 1].map((copy) => (
        <div key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
          {items.map((item) => (
            <span
              key={item}
              className="pill pill-hover me-3 font-mono whitespace-nowrap text-muted-foreground"
            >
              {item}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export function TechMarquee() {
  return (
    <div className="marquee-pause relative space-y-3 overflow-hidden border-y border-border py-5">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent md:w-28"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent md:w-28"
      />
      <Row items={rowOne} />
      <Row items={rowTwo} reverse />
    </div>
  );
}
