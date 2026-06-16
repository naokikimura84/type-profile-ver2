import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { PageIntro } from "@/components/PageIntro";

export default function AuthCallbackPage() {
  return (
    <Container className="space-y-8 py-8 sm:py-14">
      <PageIntro
        body="Supabase AuthのOAuth callbackを受けるためのルートです。Phase 1でセッション確立処理を接続します。"
        eyebrow="AUTH CALLBACK"
        title="認証処理用ページ"
      />
      <Card>
        <p className="text-sm leading-7 text-muted">
          現在はプレースホルダーです。実装時はここで認証コードをセッションへ変換し、初回ユーザーをオンボーディングへ送ります。
        </p>
      </Card>
    </Container>
  );
}
