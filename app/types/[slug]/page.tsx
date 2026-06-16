import Link from "next/link";
import { notFound } from "next/navigation";
import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { PageIntro } from "@/components/PageIntro";
import { getTypeTheoryPage, typeTheoryPages } from "@/lib/typeTheoryPages";

export function generateStaticParams() {
  return typeTheoryPages.map((page) => ({ slug: page.slug }));
}

export default async function TypeTheoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getTypeTheoryPage(slug);

  if (!page) {
    notFound();
  }

  return (
    <Container className="space-y-8 py-8 sm:py-14">
      <PageIntro
        body={page.summary}
        eyebrow={page.group}
        title={page.label}
      />

      <section className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <Card className="space-y-5">
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-full bg-accent text-background">
              <i aria-hidden="true" className={`fa-solid ${page.icon}`} />
            </span>
            <div>
              <h2 className="text-xl font-semibold text-foreground">概要</h2>
              <p className="mt-1 text-sm text-muted">
                本文は後ほど追加します。
              </p>
            </div>
          </div>

          <div className="min-h-48 rounded-card border border-dashed border-border bg-paper p-5">
            <p className="text-sm leading-7 text-muted">
              ここに{page.label}の概要テキストを入れます。現段階ではデザイン統一のための空ページです。
            </p>
          </div>
        </Card>

        <Card className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            各タイプの解説
          </h2>
          <div className="min-h-48 rounded-card border border-dashed border-border bg-paper p-5">
            <p className="text-sm leading-7 text-muted">
              ここにタイプ別の解説一覧を入れます。
            </p>
          </div>
          <Link
            className="focus-ring tap-highlight inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border px-4 text-sm font-semibold text-foreground transition hover:border-accent hover:text-accent"
            href="/edit/details"
          >
            <i aria-hidden="true" className="fa-solid fa-arrow-left" />
            詳細タイプ一覧へ戻る
          </Link>
        </Card>
      </section>
    </Container>
  );
}
