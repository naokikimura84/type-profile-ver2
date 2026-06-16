import Link from "next/link";
import { Container } from "@/components/Container";

const navItems = [
  { href: "/", icon: "fa-house", label: "トップ" },
  { href: "/login", icon: "fa-right-to-bracket", label: "ログイン" },
  { href: "/mypage", icon: "fa-user", label: "マイページ" },
  { href: "/edit/basic", icon: "fa-pen-nib", label: "編集" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/92 backdrop-blur">
      <Container className="flex flex-wrap items-center justify-between gap-3 py-3">
        <Link
          aria-label="タイププロファイル トップへ"
          className="focus-ring tap-highlight inline-flex min-w-0 flex-col rounded-card"
          href="/"
        >
          <span className="truncate text-base font-semibold text-foreground">
            Type Profile
          </span>
          <span className="hidden text-xs text-muted sm:inline">
            Identity Card System
          </span>
        </Link>

        <nav aria-label="主要ナビゲーション" className="min-w-0 overflow-x-auto pb-1">
          <ul className="flex w-max items-center gap-1 rounded-card border border-border bg-surface p-1 text-sm text-muted shadow-card">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  className="focus-ring tap-highlight flex items-center gap-1.5 rounded-card px-2 py-2 transition hover:bg-paper hover:text-foreground sm:px-3"
                  href={item.href}
                >
                  <i aria-hidden="true" className={`fa-solid ${item.icon} text-[12px] text-accent`} />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
