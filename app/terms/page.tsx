import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { PageIntro } from "@/components/PageIntro";

export default function TermsPage() {
  return (
    <Container className="space-y-8 py-8 sm:py-14">
      <PageIntro
        body="ログイン・プロフィール保存・画像アップロードを前提に、正式公開前に内容を整えます。"
        eyebrow="TERMS"
        title="利用規約"
      />
      <Card>
        <p className="text-sm leading-7 text-muted">
          このページは次期版の利用規約を掲載する場所です。MVP公開前に、禁止事項、免責、アカウント削除、画像利用の扱いを追記します。
        </p>
      </Card>
    </Container>
  );
}
