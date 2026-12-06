interface Props {
  eyebrow?: string;
  title: string;
  description?: string;
}

export default function SectionHeading({ eyebrow, title, description }: Props) {
  return (
    <div className="mb-10">
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h1 className="font-serif text-4xl font-bold sm:text-5xl">{title}</h1>
      {description && <p className="mt-4 max-w-2xl text-lg text-ink-soft">{description}</p>}
    </div>
  );
}
