import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { PageIntro } from "@/components/PageIntro";
import { mbtiOptions } from "@/lib/profileOptions";

export default function OnboardingPage() {
  return (
    <Container className="space-y-8 py-8 sm:py-14">
      <PageIntro
        body="初回登録は、表示名・公開ID・16Personalitiesタイプだけで完了します。詳細タイプやイメコンはあとから入力できます。"
        eyebrow="ONBOARDING"
        title="まずは軽く登録します。"
      />
      <Card className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <FieldPreview label="表示名" value="OAuth名を初期値にして編集可" />
          <FieldPreview label="公開ID / slug" value="英数字・ハイフン・アンダーバー" />
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">
            16Personalitiesタイプ
          </p>
          <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-8">
            {mbtiOptions.map((type) => (
              <button
                className="focus-ring min-h-11 rounded-card border border-border bg-paper text-sm font-semibold text-foreground transition hover:border-accent hover:text-accent"
                key={type}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </Card>
    </Container>
  );
}

function FieldPreview({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-card border border-border bg-paper px-4 py-3">
      <p className="text-xs text-muted">{label}</p>
      <p className="mt-1 text-sm font-semibold text-foreground">{value}</p>
    </div>
  );
}
