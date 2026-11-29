import type { Folder } from "@/lib/mock-data";
import SidebarItem from "./SidebarItem";

export default function Sidebar({
  folders,
  total,
}: {
  folders: Folder[];
  total: number;
}) {
  return (
    <aside className="flex w-60 shrink-0 flex-col gap-6 overflow-y-auto border-r border-zinc-200 p-4 dark:border-zinc-800">
      <SidebarItem label="ALL" href="/" count={total} />
      <div>
        <h2 className="mb-2 px-3 text-xs font-semibold uppercase text-zinc-400">
          폴더
        </h2>
        <ul className="flex flex-col gap-1">
          {folders.map((folder) => (
            <li key={folder.id}>
              <SidebarItem
                label={folder.name}
                href={`/folder/${folder.id}`}
                count={folder.count}
              />
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
