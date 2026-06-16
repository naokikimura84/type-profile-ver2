import Link from "next/link";
import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { PageIntro } from "@/components/PageIntro";
import { typeTheoryGroups } from "@/lib/typeTheoryPages";

export default function DetailsEditPage() {
  return (
    <Container className="space-y-8 py-8 sm:py-14">
      <PageIntro
        body="16Personalitiesを入口に、心理機能・エニアグラム・その他の診断を必要に応じて整理します。各項目から解説ページへ移動できます。"
        eyebrow="EDIT DETAILS"
        title="性格タイプ系を編集"
      />

      <section className="grid gap-4 lg:grid-cols-3">
        {typeTheoryGroups.map((group) => (
          <Card className="space-y-4" key={group.title}>
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full bg-accent text-background">
                <i aria-hidden="true" className={`fa-solid ${group.icon}`} />
              </span>
              <h2 className="text-xl font-semibold text-foreground">
                {group.title}
              </h2>
            </div>

            <div className="grid gap-3">
              {group.pages.map((page) => (
                <Link
                  className="focus-ring tap-highlight group rounded-card border border-border bg-paper px-4 py-3 transition hover:border-accent hover:bg-accent/10"
                  href={`/types/${page.slug}`}
                  key={page.slug}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {page.label}
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        概要と各タイプ解説を後ほど追加します。
                      </p>
                    </div>
                    <i
                      aria-hidden="true"
                      className="fa-solid fa-arrow-right text-sm text-accent transition group-hover:translate-x-1"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </Card>
        ))}
      </section>
    </Container>
  );
}
