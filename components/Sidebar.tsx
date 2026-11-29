import type { Folder } from "@/lib/mock-data";
import FolderList from "./FolderList";
import SidebarItem from "./SidebarItem";

export default function Sidebar({
  folders,
  total,
}: {
  folders: Folder[];
  total: number;
}) {
  return (
    <aside className="flex w-60 shrink-0 flex-col gap-8 overflow-y-auto border-r border-[var(--divider)] p-4">
      <SidebarItem label="ALL" href="/" count={total} />
      <div>
        <h2 className="mb-2 px-3 text-[13px] font-semibold uppercase tracking-wide text-[var(--text-sub)]">
          폴더
        </h2>
        <FolderList folders={folders} />
      </div>
    </aside>
  );
}
