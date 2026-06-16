import Link from "next/link";
import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { PageIntro } from "@/components/PageIntro";

const actions = [
  { href: "/edit/basic", icon: "fa-user-pen", label: "基本プロフィールを編集" },
  { href: "/edit/details", icon: "fa-layer-group", label: "詳細タイプを編集" },
  { href: "/u/sample", icon: "fa-up-right-from-square", label: "公開ページを見る" },
];

export default function MyPage() {
  return (
    <Container className="space-y-8 py-8 sm:py-14">
      <PageIntro
        body="ログイン後に表示する本人専用ページです。プロフィール概要、編集導線、公開ページへの導線を置きます。"
        eyebrow="MY PAGE"
        title="マイページ"
      />
      <div className="grid gap-4 md:grid-cols-[1fr_320px]">
        <Card className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground">登録概要</h2>
          <dl className="grid gap-2 sm:grid-cols-2">
            <SummaryItem label="公開ID" value="sample" />
            <SummaryItem label="16Personalities" value="ENTP" />
            <SummaryItem label="公開状態" value="非公開（初期値）" />
            <SummaryItem label="詳細入力" value="未入力あり" />
          </dl>
        </Card>
        <Card className="space-y-3">
          {actions.map((action) => (
            <Link
              className="focus-ring tap-highlight flex min-h-12 items-center gap-2 rounded-card border border-border bg-paper px-4 py-3 text-sm font-semibold text-foreground transition hover:border-accent hover:text-accent"
              href={action.href}
              key={action.href}
            >
              <i aria-hidden="true" className={`fa-solid ${action.icon}`} />
              {action.label}
            </Link>
          ))}
        </Card>
      </div>
    </Container>
  );
}

function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-card border border-border bg-paper px-4 py-3">
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="mt-1 text-sm font-semibold text-foreground">{value}</dd>
    </div>
  );
}
