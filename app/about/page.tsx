import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { PageIntro } from "@/components/PageIntro";

export default function AboutPage() {
  return (
    <Container className="space-y-8 py-8 sm:py-14">
      <PageIntro
        body="タイププロファイルは、性格タイプとイメージコンサルティング情報を整理し、共有しやすいプロフィールカードとして扱うサービスです。"
        eyebrow="ABOUT"
        title="このサービスについて"
      />
      <Card>
        <p className="text-sm leading-7 text-muted">
          本サービスは自己理解・対人理解の補助を目的としています。医学的・心理学的な診断ではなく、結果や登録内容は確定的な判定ではありません。
        </p>
      </Card>
    </Container>
  );
}
