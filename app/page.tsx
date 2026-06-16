import Link from "next/link";
import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { PageIntro } from "@/components/PageIntro";
import { ProfilePreviewCard } from "@/components/ProfilePreviewCard";

const steps = [
  "GoogleまたはXでログイン",
  "16Personalitiesタイプだけで登録",
  "詳細タイプ・イメコンを任意で追加",
  "公開カードを共有",
];

export default function HomePage() {
  return (
    <Container className="space-y-8 py-8 sm:py-14">
      <section className="grid gap-8 lg:grid-cols-[1fr_420px] lg:items-center">
        <div className="space-y-6">
          <PageIntro
            body="一般ユーザーは16Personalitiesタイプだけで始められ、詳しいユーザーはエニアグラム、心理機能、ソシオニクス、サイコソフィア、イメコンまで登録できます。"
            eyebrow="TYPE PROFILE VER.2"
            title="タイプ情報を、共有できるプロフィールカードへ。"
          />
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              className="focus-ring tap-highlight inline-flex min-h-12 items-center justify-center gap-2 rounded-card bg-accent px-5 py-3 text-sm font-semibold text-background transition hover:bg-emerald-300"
              href="/login"
            >
              <i aria-hidden="true" className="fa-solid fa-right-to-bracket" />
              ログインして始める
            </Link>
            <Link
              className="focus-ring tap-highlight inline-flex min-h-12 items-center justify-center gap-2 rounded-card border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground transition hover:border-accent"
              href="/u/sample"
            >
              <i aria-hidden="true" className="fa-solid fa-id-card" />
              公開カード見本
            </Link>
          </div>
        </div>
        <ProfilePreviewCard />
      </section>

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <Card className="space-y-3 p-4" key={step}>
            <p className="text-xs font-semibold text-accent">
              STEP {index + 1}
            </p>
            <h2 className="text-base font-semibold text-foreground">{step}</h2>
          </Card>
        ))}
      </section>
    </Container>
  );
}
