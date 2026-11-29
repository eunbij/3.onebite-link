import Link from "next/link";
import NewFolderButton from "./NewFolderButton";

export default function Header() {
  return (
    <header className="nav-blur z-10 flex h-12 shrink-0 items-center justify-between border-b border-[var(--divider)] px-6">
      <span className="text-[17px] font-semibold tracking-[-0.3px] text-[var(--text)]">
        한입 링크
      </span>
      <div className="flex items-center gap-2">
        <NewFolderButton />
        <Link
          href="/new"
          className="btn-pill rounded-full bg-[var(--accent)] px-4 py-1 text-sm text-white"
        >
          + 새 링크
        </Link>
      </div>
    </header>
  );
}
