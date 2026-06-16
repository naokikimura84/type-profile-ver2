import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { PageIntro } from "@/components/PageIntro";

const typeFields = [
  "エニアグラム基本タイプ",
  "ウィング",
  "生得本能 / サブタイプ",
  "トライタイプ",
  "16タイプ（心理機能）",
  "ソシオニクス",
  "サイコソフィア",
];

const imageFields = [
  "16パーソナルカラー診断",
  "顔タイプ診断",
  "骨格タイプ診断",
];

export default function DetailsEditPage() {
  return (
    <Container className="space-y-8 py-8 sm:py-14">
      <PageIntro
        body="詳しいユーザー向けの任意入力ページです。未入力の項目は公開カードでは非表示にします。"
        eyebrow="EDIT DETAILS"
        title="詳細タイプ・イメコン編集"
      />
      <div className="grid gap-4 lg:grid-cols-2">
        <FieldGroup fields={typeFields} title="性格タイプ系" />
        <FieldGroup fields={imageFields} title="イメージコンサルティング系" />
      </div>
    </Container>
  );
}

function FieldGroup({ fields, title }: { fields: string[]; title: string }) {
  return (
    <Card className="space-y-4">
      <h2 className="text-xl font-semibold text-foreground">{title}</h2>
      <div className="grid gap-3">
        {fields.map((field) => (
          <div className="rounded-card border border-border bg-paper px-4 py-3" key={field}>
            <p className="text-sm font-semibold text-foreground">{field}</p>
            <p className="mt-1 text-xs text-muted">任意入力。空欄ならカードに出しません。</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
