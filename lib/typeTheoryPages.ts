export type TypeTheoryPage = {
  slug: string;
  label: string;
  group: string;
  icon: string;
  summary: string;
};

export const typeTheoryGroups = [
  {
    title: "16タイプ",
    icon: "fa-table-cells-large",
    pages: [
      {
        slug: "16personalities",
        label: "16Personalities",
        group: "16タイプ",
        icon: "fa-id-badge",
        summary:
          "一般ユーザーが最初に入力する入口です。概要とタイプ別解説は後ほど追加します。",
      },
      {
        slug: "cognitive-functions",
        label: "16タイプ（心理機能）",
        group: "16タイプ",
        icon: "fa-brain",
        summary:
          "心理機能スタックを整理するページです。概要と各機能の解説は後ほど追加します。",
      },
    ],
  },
  {
    title: "エニアグラム",
    icon: "fa-diagram-project",
    pages: [
      {
        slug: "enneagram",
        label: "9の性格",
        group: "エニアグラム",
        icon: "fa-circle-nodes",
        summary:
          "エニアグラムの基本タイプを整理するページです。各タイプ解説は後ほど追加します。",
      },
      {
        slug: "wing",
        label: "ウィング",
        group: "エニアグラム",
        icon: "fa-feather",
        summary:
          "ウィングの見方を整理するページです。解説本文は後ほど追加します。",
      },
      {
        slug: "instinct",
        label: "生得本能",
        group: "エニアグラム",
        icon: "fa-compass",
        summary:
          "生得本能とサブタイプを整理するページです。解説本文は後ほど追加します。",
      },
      {
        slug: "tritype",
        label: "トライタイプ",
        group: "エニアグラム",
        icon: "fa-play",
        summary:
          "トライタイプを整理するページです。各組み合わせの解説は後ほど追加します。",
      },
    ],
  },
  {
    title: "その他の診断",
    icon: "fa-sitemap",
    pages: [
      {
        slug: "socionics",
        label: "ソシオニクス",
        group: "その他の診断",
        icon: "fa-chess-board",
        summary:
          "ソシオニクスを整理するページです。タイプ別解説は後ほど追加します。",
      },
      {
        slug: "psychosophy",
        label: "サイコソフィア",
        group: "その他の診断",
        icon: "fa-cubes",
        summary:
          "サイコソフィアを整理するページです。タイプ別解説は後ほど追加します。",
      },
    ],
  },
] satisfies { title: string; icon: string; pages: TypeTheoryPage[] }[];

export const typeTheoryPages = typeTheoryGroups.flatMap((group) => group.pages);

export function getTypeTheoryPage(slug: string) {
  return typeTheoryPages.find((page) => page.slug === slug);
}
