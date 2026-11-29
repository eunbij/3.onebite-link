"use client";

import type { Folder } from "@/lib/mock-data";
import { useFolders } from "./FolderProvider";
import SidebarItem from "./SidebarItem";

export default function FolderList({ folders }: { folders: Folder[] }) {
  const { extraFolders } = useFolders();
  return (
    <ul className="flex flex-col gap-1">
      {[...folders, ...extraFolders].map((folder) => (
        <li key={folder.id}>
          <SidebarItem
            label={folder.name}
            href={`/folder/${folder.id}`}
            count={folder.count}
          />
        </li>
      ))}
    </ul>
  );
}
