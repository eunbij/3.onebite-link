import Link from "next/link";

export default function Header() {
  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-zinc-200 bg-background px-6 dark:border-zinc-800">
      <span className="text-lg font-bold tracking-tight">한입 링크</span>
      <Link
        href="/new"
        className="rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-80"
      >
        + 새 링크
      </Link>
    </header>
  );
}
