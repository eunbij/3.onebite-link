"use client";

import { useFolders } from "./FolderProvider";

export default function ExtraFolderView({ id }: { id: string }) {
  const { extraFolders } = useFolders();
  const folder = extraFolders.find((f) => f.id === id);
  return (
    <p className="py-20 text-center text-[var(--text-sub)]">
      {folder
        ? `'${folder.name}' 폴더에 저장된 링크가 없습니다.`
        : "폴더를 찾을 수 없습니다."}
    </p>
  );
}
