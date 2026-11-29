"use client";

import type { LinkItem } from "@/lib/mock-data";
import { useFolders } from "./FolderProvider";
import LinkCard from "./LinkCard";

export default function LinkGrid({
  links,
  folderName,
}: {
  links: LinkItem[];
  folderName?: string;
}) {
  const { addedLinks } = useFolders();
  const added = folderName
    ? addedLinks.filter((link) => link.folder === folderName)
    : addedLinks;
  const all = [...added, ...links];

  if (all.length === 0) {
    return (
      <p className="py-20 text-center text-[var(--text-sub)]">
        저장된 링크가 없습니다.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {all.map((link) => (
        <LinkCard key={link.id} link={link} />
      ))}
    </div>
  );
}
