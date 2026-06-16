import Link from "next/link";

const primarySystems = [
  {
    href: "/edit/details",
    icon: "fa-table-cells-large",
    label: "16タイプ",
  },
  {
    href: "/edit/details",
    icon: "fa-diagram-project",
    label: "エニアグラム",
  },
  {
    href: "/edit/details",
    icon: "fa-gem",
    label: "イメージコンサルティング",
  },
];

const secondarySystems = [
  { href: "/edit/details", label: "ソシオニクス" },
  { href: "/edit/details", label: "サイコソフィア" },
];

const featureCards = [
  {
    href: "/about",
    icon: "fa-compass",
    label: "はじめての方へ",
  },
  {
    href: "/edit/details",
    icon: "fa-layer-group",
    label: "性格タイプ論",
  },
  {
    href: "/faq",
    icon: "fa-circle-question",
    label: "よく頂く質問",
  },
  {
    href: "/u/sample",
    icon: "fa-network-wired",
    label: "相関図",
  },
];

export default function HomePage() {
  return (
    <div className="bg-background">
      <section className="mx-auto grid w-full max-w-[1480px] gap-8 px-page py-7 sm:py-10 lg:grid-cols-[330px_minmax(0,1fr)] lg:gap-12">
        <aside className="flex flex-col gap-6 lg:pt-24">
          <div className="grid gap-3">
            {primarySystems.map((item) => (
              <Link
                className="focus-ring tap-highlight group flex min-h-16 items-center gap-4 rounded-full border-2 border-white/88 bg-white/[0.02] px-3 text-lg font-semibold text-foreground transition hover:border-accent hover:bg-accent/10 sm:text-xl"
                href={item.href}
                key={item.label}
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-zinc-700 text-sm text-white transition group-hover:bg-accent group-hover:text-background">
                  <i aria-hidden="true" className={`fa-solid ${item.icon}`} />
                </span>
                <span>{item.label}</span>
              </Link>
            ))}
          </div>

          <nav aria-label="その他のタイプ論" className="grid gap-3 px-2 sm:px-6">
            {secondarySystems.map((item) => (
              <Link
                className="focus-ring tap-highlight w-fit rounded-card text-xl font-medium text-white/88 transition hover:text-accent sm:text-2xl"
                href={item.href}
                key={item.label}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>

        <div className="space-y-7">
          <div className="relative min-h-[360px] overflow-hidden rounded-card border border-white/10 bg-zinc-700 shadow-card sm:min-h-[460px] lg:min-h-[520px]">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(52,211,153,0.34),transparent_42%),radial-gradient(circle_at_78%_22%,rgba(255,255,255,0.16),transparent_28%),linear-gradient(180deg,rgba(255,255,255,0.06),rgba(0,0,0,0.34))]" />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
            <div className="relative flex h-full min-h-[360px] flex-col justify-between p-6 sm:min-h-[460px] sm:p-8 lg:min-h-[520px]">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                  Type Profile
                </p>
                <div className="hidden h-8 items-center rounded-full border border-white/30 px-3 text-xs text-white/78 sm:flex">
                  Public identity card
                </div>
              </div>

              <div className="max-w-2xl">
                <h1 className="text-4xl font-semibold leading-tight text-white sm:text-6xl lg:text-7xl">
                  自分のタイプを、
                  <span className="block text-accent">一枚のプロフィールへ。</span>
                </h1>
                <p className="mt-5 max-w-xl text-sm leading-7 text-white/76 sm:text-base">
                  16Personalitiesから入り、エニアグラム、心理機能、ソシオニクス、サイコソフィア、イメコンまで整理できる次期版プロトタイプです。
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  className="focus-ring tap-highlight inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-background transition hover:bg-emerald-300"
                  href="/login"
                >
                  <i aria-hidden="true" className="fa-solid fa-right-to-bracket" />
                  ログインして作成
                </Link>
                <Link
                  className="focus-ring tap-highlight inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/60 px-5 py-3 text-sm font-semibold text-white transition hover:border-accent hover:text-accent"
                  href="/u/sample"
                >
                  <i aria-hidden="true" className="fa-solid fa-id-card" />
                  サンプルを見る
                </Link>
              </div>
            </div>
          </div>

          <section
            aria-label="主要メニュー"
            className="grid grid-cols-2 gap-3 lg:grid-cols-4"
          >
            {featureCards.map((card) => (
              <Link
                className="focus-ring tap-highlight group flex aspect-[1.12/1] min-h-32 flex-col items-center justify-center gap-4 rounded-card border border-white/10 bg-zinc-700 px-4 text-center text-sm font-semibold text-white transition hover:border-accent hover:bg-zinc-800 sm:text-base"
                href={card.href}
                key={card.label}
              >
                <span className="grid size-11 place-items-center rounded-full border border-white/18 bg-black/28 text-accent transition group-hover:bg-accent group-hover:text-background">
                  <i aria-hidden="true" className={`fa-solid ${card.icon}`} />
                </span>
                {card.label}
              </Link>
            ))}
          </section>
        </div>
      </section>
    </div>
  );
}
