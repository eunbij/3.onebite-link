import type { Folder, LinkItem } from "@/lib/mock-data";
import FolderList from "./FolderList";
import AllLinkItem from "./AllLinkItem";
import Link from "next/link";
import LogoutButton from "./LogoutButton";

export default function Sidebar({
  folders,
  links,
}: {
  folders: Folder[];
  links: LinkItem[];
}) {
  return (
    <aside className="flex w-60 shrink-0 flex-col gap-8 overflow-y-auto border-r border-[var(--divider)] p-4">
      <AllLinkItem links={links} />
      <div>
        <h2 className="mb-2 px-3 text-[13px] font-semibold uppercase tracking-wide text-[var(--text-sub)]">
          폴더
        </h2>
        <FolderList folders={folders} links={links} />
      </div>
      <div className="sticky bottom-0 mt-auto border-t border-[var(--divider)] bg-[var(--bg)] pt-2">
        <LogoutButton />
        <Link
          href="/privacy"
          className="nav-item block rounded-[10px] px-3 py-2 text-[13px] text-[var(--text-sub)]"
        >
          개인정보 처리방침
        </Link>
      </div>
    </aside>
  );
}
