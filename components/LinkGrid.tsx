"use client";

import { useRef, useState } from "react";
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
  const { addedLinks, deletedLinks, removeLink } = useFolders();
  const [target, setTarget] = useState<LinkItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const added = folderName
    ? addedLinks.filter((link) => link.folder === folderName)
    : addedLinks;
  const all = [...added, ...links].filter(
    (link) => !deletedLinks.some((d) => d.id === link.id),
  );

  const openConfirm = (link: LinkItem) => {
    setTarget(link);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const confirm = () => {
    if (target) removeLink(target);
    close();
  };

  return (
    <>
      {all.length === 0 ? (
        <p className="py-20 text-center text-[var(--text-sub)]">
          저장된 링크가 없습니다.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {all.map((link) => (
            <LinkCard key={link.id} link={link} onDelete={openConfirm} />
          ))}
        </div>
      )}
      <dialog
        ref={dialogRef}
        onClick={(e) => e.target === dialogRef.current && close()}
        className="modal m-auto w-[min(420px,calc(100%-48px))] rounded-2xl bg-[var(--bg)] p-0 text-[var(--text)] shadow-[0_8px_40px_rgba(0,0,0,0.16)]"
      >
        <div className="flex flex-col gap-5 p-6">
          <h2 className="text-2xl font-semibold leading-[1.2] tracking-[-0.3px]">
            링크 삭제
          </h2>
          <p className="text-[var(--text-sub)]">
            &lsquo;{target?.title}&rsquo; 링크를 정말 삭제할까요?
          </p>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={close}
              className="link-hover px-4 py-2 text-[17px] text-[var(--accent)]"
            >
              취소
            </button>
            <button
              type="button"
              onClick={confirm}
              className="rounded-full bg-[var(--error)] px-6 py-2 text-[17px] text-white transition-opacity duration-300 hover:opacity-85"
            >
              삭제
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
