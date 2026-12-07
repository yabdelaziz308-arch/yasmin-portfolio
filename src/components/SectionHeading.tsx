interface Props {
  title: string;
  description?: string;
}

export default function SectionHeading({ title, description }: Props) {
  return (
    <div className="mb-10">
      <h1 className="font-serif text-4xl font-bold sm:text-5xl">{title}</h1>
      {description && <p className="mt-4 max-w-2xl text-lg text-ink-soft">{description}</p>}
    </div>
  );
}
