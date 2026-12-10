/** Titre de section des pages produit : une seule voix typographique. */
export function SectionHeading({ title, desc }: { title: string; desc?: string }) {
  return (
    <div className="max-w-2xl">
      <h2 className="font-display text-3xl font-semibold tracking-tight text-balance text-ink lg:text-[2.5rem] lg:leading-[1.1]">
        {title}
      </h2>
      {desc && <p className="mt-4 text-lg text-pretty text-muted">{desc}</p>}
    </div>
  );
}
