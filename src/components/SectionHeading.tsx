interface Props {
  eyebrow?: string;
  title: string;
  description?: string;
}

export default function SectionHeading({ eyebrow, title, description }: Props) {
  return (
    <div className="mb-10">
      {eyebrow && (
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-ink-soft">
          {eyebrow}
        </p>
      )}
      <h1 className="font-serif text-4xl font-bold sm:text-5xl">{title}</h1>
      <div className="mt-4 h-1 w-16 rounded-full bg-accent" />
      {description && <p className="mt-5 max-w-2xl text-lg text-ink-soft">{description}</p>}
    </div>
  );
}
