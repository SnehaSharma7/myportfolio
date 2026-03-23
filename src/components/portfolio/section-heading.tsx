type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-14 max-w-3xl text-center">
      <p className="mb-3 inline-flex rounded-full border border-white/15 bg-white/5 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-cyan-200 uppercase">
        {eyebrow}
      </p>
      <h2 className="text-balance text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-pretty text-base leading-relaxed text-zinc-300 sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
