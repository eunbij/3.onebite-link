"use client";

import type { LinkItem } from "@/lib/mock-data";
import { useFolders } from "./FolderProvider";
import LinkGrid from "./LinkGrid";

export default function ExtraFolderView({
  id,
  links,
}: {
  id: string;
  links: LinkItem[];
}) {
  const { extraFolders } = useFolders();
  const folder = extraFolders.find((f) => f.id === id);
  if (!folder) {
    return (
      <p className="py-20 text-center text-[var(--text-sub)]">
        폴더를 찾을 수 없습니다.
      </p>
    );
  }
  return <LinkGrid links={links} folderName={folder.name} />;
}
