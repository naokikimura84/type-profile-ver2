import { Container } from "@/components/Container";

const sampleProfile = {
  displayName: "名前/ハンドルネーム",
  avatarLabel: "",
  mbti16p: "ENTP-A",
  enneagram: "3w4",
  instinct: "sp/sx",
  tritype: "386",
  socionics: "ILE(ENTp)",
  psychosophy: "EVFL",
  personalColor: "ブライトスプリング",
  faceType: "フレッシュ",
  skeletalType: "ウェーブ",
  bio: "160文字の自己紹介/自由記入欄160文字の自己紹介/自由記入欄160文字の自己紹介/自由記入欄160文字の自己紹介/自由記入欄",
};

export default async function PublicProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <Container className="py-8 sm:py-14">
      <section className="mx-auto max-w-6xl space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
          /u/{slug}
        </p>

        <div className="grid gap-4 lg:grid-cols-2">
          <ProfileCard profile={sampleProfile} />
          <ProfileDetails profile={sampleProfile} />
        </div>
      </section>
    </Container>
  );
}

function ProfileCard({ profile }: { profile: typeof sampleProfile }) {
  const badges = [profile.mbti16p, profile.enneagram].filter(Boolean);
  const typeCode = [
    profile.mbti16p?.replace("-A", "").replace("-T", ""),
    profile.enneagram,
    profile.instinct,
    profile.tritype,
    profile.socionics,
    profile.psychosophy,
  ]
    .filter(Boolean)
    .join("-");
  const imageCode = [
    profile.personalColor ? `PD:${profile.personalColor}` : "",
    profile.faceType ? `顔タイプ:${profile.faceType}` : "",
    profile.skeletalType ? `骨格タイプ:${profile.skeletalType}` : "",
  ]
    .filter(Boolean)
    .join("、");

  return (
    <article className="overflow-hidden rounded-card border border-white/10 bg-background p-4 shadow-card sm:p-5">
      <div className="grid gap-5 sm:grid-cols-[185px_minmax(0,1fr)] lg:grid-cols-1 xl:grid-cols-[185px_minmax(0,1fr)]">
        <div className="aspect-square w-full rounded-card bg-zinc-600" />

        <div className="min-w-0 space-y-3">
          {profile.displayName ? (
            <h1 className="text-2xl font-bold leading-tight text-white sm:text-3xl">
              {profile.displayName}
            </h1>
          ) : null}

          {badges.length > 0 ? (
            <div className="flex flex-wrap gap-3">
              {badges.map((badge) => (
                <span
                  className="rounded-full bg-emerald-400 px-5 py-2 text-xl font-bold leading-none text-white"
                  key={badge}
                >
                  {badge}
                </span>
              ))}
            </div>
          ) : null}

          {typeCode || imageCode ? (
            <p className="break-words text-lg font-bold leading-snug text-white sm:text-xl">
              {typeCode ? <>{typeCode}</> : null}
              {typeCode && imageCode ? <br /> : null}
              {imageCode ? <>{imageCode}</> : null}
            </p>
          ) : null}
        </div>
      </div>

      {profile.bio ? (
        <p className="mt-4 text-base font-bold leading-relaxed text-white sm:text-lg">
          {profile.bio}
        </p>
      ) : null}
    </article>
  );
}

function ProfileDetails({ profile }: { profile: typeof sampleProfile }) {
  const personalityItems = [
    { label: "16Personalities", value: profile.mbti16p },
    { label: "エニアグラム", value: profile.enneagram },
    { label: "生得本能", value: profile.instinct },
    { label: "トライタイプ", value: profile.tritype },
    { label: "ソシオニクス", value: profile.socionics },
    { label: "サイコソフィア", value: profile.psychosophy },
  ].filter((item) => item.value);

  const imageItems = [
    { label: "16パーソナルカラー診断", value: profile.personalColor },
    { label: "顔タイプ診断", value: profile.faceType },
    { label: "骨格タイプ診断", value: profile.skeletalType },
  ].filter((item) => item.value);

  return (
    <aside className="grid gap-4">
      {personalityItems.length > 0 ? (
        <DetailPanel items={personalityItems} title="性格タイプ" />
      ) : null}
      {imageItems.length > 0 ? (
        <DetailPanel items={imageItems} title="イメージコンサルティング" />
      ) : null}
    </aside>
  );
}

function DetailPanel({
  items,
  title,
}: {
  items: { label: string; value: string | undefined }[];
  title: string;
}) {
  return (
    <section className="rounded-card border border-white/10 bg-surface p-4 shadow-card sm:p-5">
      <h2 className="text-lg font-bold text-white">{title}</h2>
      <dl className="mt-4 grid gap-3">
        {items.map((item) => (
          <div
            className="flex items-center justify-between gap-4 rounded-card border border-border bg-paper px-4 py-3"
            key={item.label}
          >
            <dt className="text-sm text-muted">{item.label}</dt>
            <dd className="text-right text-sm font-bold text-white">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
