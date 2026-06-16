import Link from "next/link";
import { Container } from "@/components/Container";

const footerLinks = [
  { href: "/about", label: "このサービスについて" },
  { href: "/terms", label: "利用規約" },
  { href: "/privacy", label: "プライバシーポリシー" },
];

export function Footer() {
  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-foreground">Type Profile</p>
          <p className="mt-1 text-xs text-muted">
            16Personalitiesから始める、詳細プロフィールカード。
          </p>
        </div>
        <nav aria-label="補助リンク">
          <ul className="flex flex-wrap gap-3 text-xs text-muted">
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
