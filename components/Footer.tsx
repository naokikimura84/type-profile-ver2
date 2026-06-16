import Link from "next/link";
import { Container } from "@/components/Container";

const footerLinks = [
  { href: "/about", label: "このサービスについて" },
  { href: "/terms", label: "利用規約" },
  { href: "/privacy", label: "プライバシーポリシー" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-zinc-700 text-white">
      <Container className="flex flex-col gap-5 py-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-2xl font-semibold">Type Profile</p>
          <p className="mt-2 max-w-xl text-sm leading-6 text-white/70">
            タイプ論とイメージコンサルティングを一枚のプロフィールにまとめるサービスです。
          </p>
        </div>
        <nav aria-label="フッターリンク">
          <ul className="flex flex-wrap gap-4 text-sm text-white/76">
            {footerLinks.map((item) => (
              <li key={item.href}>
                <Link className="transition hover:text-accent" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </footer>
  );
}
