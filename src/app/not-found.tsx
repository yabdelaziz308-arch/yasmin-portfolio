import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-24 text-center">
      <p className="font-serif text-8xl font-bold text-accent">404</p>
      <h1 className="mt-4 font-serif text-3xl font-bold">Page not found</h1>
      <p className="mt-3 text-ink-soft">The page you&apos;re looking for doesn&apos;t exist.</p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-full bg-accent px-7 py-3 font-semibold text-primary transition hover:bg-accent/75"
      >
        Back home
      </Link>
    </div>
  );
}
