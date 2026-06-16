import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { PageIntro } from "@/components/PageIntro";

export default function LoginPage() {
  return (
    <Container className="space-y-8 py-8 sm:py-14">
      <PageIntro
        body="Phase 1でSupabase Authを接続します。最初はGoogleログインを通し、その後Xログインを追加します。"
        eyebrow="LOGIN"
        title="ログイン"
      />
      <Card className="mx-auto max-w-lg space-y-3">
        <button className="focus-ring inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-card bg-accent px-5 py-3 text-sm font-semibold text-background">
          <i aria-hidden="true" className="fa-brands fa-google" />
          Googleで続ける
        </button>
        <button className="focus-ring inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-card border border-border bg-paper px-5 py-3 text-sm font-semibold text-foreground">
          <i aria-hidden="true" className="fa-brands fa-x-twitter" />
          Xで続ける
        </button>
        <p className="text-xs leading-6 text-muted">
          現時点では見た目のみです。Supabase設定後に認証処理を接続します。
        </p>
      </Card>
    </Container>
  );
}
