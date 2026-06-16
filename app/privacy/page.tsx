import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { PageIntro } from "@/components/PageIntro";

export default function PrivacyPage() {
  return (
    <Container className="space-y-8 py-8 sm:py-14">
      <PageIntro
        body="Supabase Auth、プロフィール保存、アバター画像保存を前提にしたプライバシーポリシーを整えます。"
        eyebrow="PRIVACY"
        title="プライバシーポリシー"
      />
      <Card>
        <p className="text-sm leading-7 text-muted">
          メールアドレスは認証のためにSupabase Auth側で扱い、画面には表示しません。本名入力は推奨せず、表示名はニックネームを前提にします。
        </p>
      </Card>
    </Container>
  );
}
