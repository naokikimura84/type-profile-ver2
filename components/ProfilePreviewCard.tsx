const sampleItems = [
  ["16Personalities", "ENTP"],
  ["エニアグラム", "タイプ7"],
  ["ソシオニクス", "ILE"],
  ["サイコソフィア", "VLEF"],
  ["パーソナルカラー", "ブライトスプリング"],
  ["顔タイプ", "フレッシュ"],
  ["骨格", "ウェーブ"],
];

export function ProfilePreviewCard() {
  return (
    <section className="rounded-card border border-border bg-surface p-4 shadow-card">
      <div className="rounded-card border border-border bg-background p-5">
        <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
          <div>
            <p className="text-xs font-semibold text-accent">
              PUBLIC PROFILE
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-foreground">
              sample.id
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              16Personalitiesだけで登録し、詳細はあとから追加できます。
            </p>
          </div>
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-card border border-border bg-paper text-accent">
            <i aria-hidden="true" className="fa-solid fa-fingerprint text-2xl" />
          </div>
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-2">
          {sampleItems.map(([label, value]) => (
            <div
              className="rounded-card border border-border bg-paper px-3 py-2"
              key={label}
            >
              <dt className="text-[10px] font-semibold leading-4 text-muted">
                {label}
              </dt>
              <dd className="mt-1 break-words text-sm font-semibold text-foreground">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
