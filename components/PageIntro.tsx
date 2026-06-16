type PageIntroProps = {
  eyebrow: string;
  title: string;
  body: string;
};

export function PageIntro({ body, eyebrow, title }: PageIntroProps) {
  return (
    <section className="space-y-4">
      <p className="inline-flex items-center gap-2 rounded-card border border-border bg-surface px-3 py-1 text-xs font-semibold text-accent">
        {eyebrow}
      </p>
      <div className="space-y-3">
        <h1 className="max-w-3xl text-3xl font-semibold leading-tight text-foreground sm:text-5xl">
          {title}
        </h1>
        <p className="max-w-2xl text-base leading-8 text-muted">{body}</p>
      </div>
    </section>
  );
}
