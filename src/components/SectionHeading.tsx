export function SectionHeading({ eyebrow, title, number }: { eyebrow: string; title: string; number: string }) {
  return (
    <div className="mb-12 grid gap-5 border-b hairline pb-6 md:grid-cols-[100px_1fr] md:items-end">
      <span className="font-mono text-xs tracking-[0.2em] text-gold">{number}</span>
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-ink/45">{eyebrow}</p>
        <h2 className="font-serif text-4xl tracking-[-0.035em] sm:text-5xl">{title}</h2>
      </div>
    </div>
  );
}
