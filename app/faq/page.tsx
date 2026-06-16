import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { PageIntro } from "@/components/PageIntro";

const faqItems = [
  {
    question: "Q. ここに質問を入れます",
    answer:
      "ここに回答文を入れます。あとからClaudeなどで作成したQ&Aテキストに差し替えられる想定です。",
  },
  {
    question: "Q. ここに質問を入れます",
    answer:
      "ここに回答文を入れます。サービスの使い方、登録内容、公開範囲などを説明する場所として使えます。",
  },
  {
    question: "Q. ここに質問を入れます",
    answer:
      "ここに回答文を入れます。医学的・心理学的診断ではないことなど、注意事項もここにまとめられます。",
  },
  {
    question: "Q. ここに質問を入れます",
    answer:
      "ここに回答文を入れます。ログイン、プロフィール公開、SNS共有などの質問を追加できます。",
  },
];

export default function FaqPage() {
  return (
    <Container className="space-y-8 py-8 sm:py-14">
      <PageIntro
        body="サービスの使い方や入力項目について、よくある質問をQ&A形式でまとめるページです。"
        eyebrow="FAQ"
        title="よく頂く質問"
      />

      <section className="grid gap-4">
        {faqItems.map((item, index) => (
          <Card className="space-y-3" key={`${item.question}-${index}`}>
            <div className="flex items-start gap-3">
              <span className="mt-1 grid size-8 shrink-0 place-items-center rounded-full bg-accent text-sm font-bold text-background">
                Q
              </span>
              <div>
                <h2 className="text-lg font-semibold text-foreground">
                  {item.question}
                </h2>
                <p className="mt-3 border-l border-accent/60 pl-4 text-sm leading-7 text-muted">
                  {item.answer}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </section>
    </Container>
  );
}
