import Link from "next/link";
import { Container } from "@/components/Container";

export function Header() {
  return (
    <header className="border-b border-white/10 bg-background">
      <Container className="flex flex-col gap-4 py-5 lg:flex-row lg:items-center lg:justify-between">
        <Link
          aria-label="Type Profile トップへ"
          className="focus-ring tap-highlight w-fit rounded-card text-3xl font-semibold tracking-normal text-foreground sm:text-4xl"
          href="/"
        >
          Type Profile
        </Link>

        <div className="flex flex-col gap-3 lg:w-[70%] lg:flex-row lg:items-center lg:justify-end">
          <label className="focus-within:border-accent flex min-h-12 w-full items-center gap-3 rounded-full border-2 border-white/88 bg-white/[0.02] px-4 text-white transition lg:max-w-[720px]">
            <span className="sr-only">検索</span>
            <input
              className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-white/48"
              placeholder="タイプ、理論、プロフィールを検索"
              type="search"
            />
            <i aria-hidden="true" className="fa-solid fa-magnifying-glass text-2xl text-white" />
          </label>

          <nav aria-label="アカウント">
            <ul className="flex items-center gap-3">
              <li>
                <Link
                  className="focus-ring tap-highlight inline-flex min-h-12 items-center justify-center rounded-full border-2 border-white/88 px-6 text-sm font-semibold text-white transition hover:border-accent hover:text-accent"
                  href="/login"
                >
                  Login
                </Link>
              </li>
              <li>
                <Link
                  className="focus-ring tap-highlight inline-flex min-h-12 items-center justify-center rounded-full border-2 border-white/88 px-6 text-sm font-semibold text-white transition hover:border-accent hover:bg-accent hover:text-background"
                  href="/login"
                >
                  Sign up
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </Container>
    </header>
  );
}
