import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { PageIntro } from "@/components/PageIntro";

const fields = [
  "表示名",
  "公開ID / slug",
  "16Personalitiesタイプ",
  "自己紹介",
  "プロフィール画像",
  "公開/非公開設定",
  "年代",
  "性別（内部/集計用）",
  "仕事内容/職種",
  "興味関心",
];

export default function BasicEditPage() {
  return (
    <Container className="space-y-8 py-8 sm:py-14">
      <PageIntro
        body="一般ユーザーでも入力しやすい基本プロフィールを扱います。性別など内部集計寄りの項目は、公開カードには出さない既定にします。"
        eyebrow="EDIT BASIC"
        title="基本プロフィール編集"
      />
      <Card className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          {fields.map((field) => (
            <div className="rounded-card border border-border bg-paper px-4 py-3" key={field}>
              <p className="text-sm font-semibold text-foreground">{field}</p>
              <p className="mt-1 text-xs text-muted">Supabase接続後に入力欄へ置き換えます。</p>
            </div>
          ))}
        </div>
      </Card>
    </Container>
  );
}
