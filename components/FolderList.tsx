"use client";

import { useRef, useState, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { Folder, LinkItem } from "@/lib/mock-data";
import { deleteFolder, renameFolder } from "@/app/actions";
import { useFolders } from "./FolderProvider";
import SidebarItem from "./SidebarItem";

export default function FolderList({
  folders,
  links,
}: {
  folders: Folder[];
  links: LinkItem[];
}) {
  const {
    extraFolders,
    getLinks,
  } = useFolders();
  const [target, setTarget] = useState<Folder | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [editTarget, setEditTarget] = useState<Folder | null>(null);
  const [editName, setEditName] = useState("");
  const editRef = useRef<HTMLDialogElement>(null);
  const [editError, setEditError] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [isPending, startTransition] = useTransition();
  const pathname = usePathname();
  const router = useRouter();

  const current = getLinks(links);
  const visible = [...folders, ...extraFolders]
    .map((f) => ({
      ...f,
      count: current.filter((link) => link.folderId === f.id).length,
    }));

  const openEdit = (folder: Folder) => {
    setEditTarget(folder);
    setEditName(folder.name);
    setEditError("");
    editRef.current?.showModal();
  };

  const closeEdit = () => editRef.current?.close();

  const submitEdit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = editName.trim();
    if (!editTarget || !trimmed || isPending) return;
    startTransition(async () => {
      const result = await renameFolder(editTarget.id, trimmed);
      if (result.error) setEditError(result.error);
      else closeEdit();
    });
  };

  const openConfirm = (folder: Folder) => {
    setTarget(folder);
    setDeleteError("");
    dialogRef.current?.showModal();
  };

  const close = () => dialogRef.current?.close();

  const confirm = () => {
    if (!target || isPending) return;
    startTransition(async () => {
      const result = await deleteFolder(target.id);
      if (result.error) {
        setDeleteError(result.error);
        return;
      }
      if (pathname === `/folder/${target.id}`) router.push("/");
      close();
    });
  };

  return (
    <>
      <ul className="flex flex-col gap-1">
        {visible.map((folder) => (
          <li key={folder.id} className="folder-row relative">
            <SidebarItem
              label={folder.name}
              href={`/folder/${folder.id}`}
              count={folder.count}
            />
            <button
              type="button"
              aria-label={`${folder.name} 폴더 이름 수정`}
              onClick={() => openEdit(folder)}
              className="delete-btn edit-btn absolute top-1/2 right-9 flex size-7 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--card-hover)] text-[var(--text-sub)]"
            >
              <svg
                viewBox="0 0 24 24"
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 20h4L19 9l-4-4L4 16v4zM13.5 6.5l4 4" />
              </svg>
            </button>
            <button
              type="button"
              aria-label={`${folder.name} 폴더 삭제`}
              onClick={() => openConfirm(folder)}
              className="delete-btn absolute top-1/2 right-2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--card-hover)] text-[var(--text-sub)]"
            >
              <svg
                viewBox="0 0 24 24"
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6" />
              </svg>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={editRef}
        onClick={(e) => e.target === editRef.current && closeEdit()}
        className="modal m-auto w-[min(420px,calc(100%-48px))] rounded-2xl bg-[var(--bg)] p-0 text-[var(--text)] shadow-[0_8px_40px_rgba(0,0,0,0.16)]"
      >
        <form onSubmit={submitEdit} className="flex flex-col gap-5 p-6">
          <h2 className="text-2xl font-semibold leading-[1.2] tracking-[-0.3px]">
            폴더 이름 수정
          </h2>
          <input
            type="text"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            placeholder="폴더 이름"
            maxLength={30}
            autoFocus
            className="field w-full rounded-[10px] border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[17px]"
          />
          {editError && (
            <p className="text-sm text-[var(--error)]">{editError}</p>
          )}
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={closeEdit}
              className="link-hover px-4 py-2 text-[17px] text-[var(--accent)]"
            >
              취소
            </button>
            <button
              type="submit"
              disabled={!editName.trim() || isPending}
              className="btn-pill rounded-full bg-[var(--accent)] px-6 py-2 text-[17px] text-white disabled:cursor-not-allowed disabled:opacity-30"
            >
              저장
            </button>
          </div>
        </form>
      </dialog>
      <dialog
        ref={dialogRef}
        onClick={(e) => e.target === dialogRef.current && close()}
        className="modal m-auto w-[min(420px,calc(100%-48px))] rounded-2xl bg-[var(--bg)] p-0 text-[var(--text)] shadow-[0_8px_40px_rgba(0,0,0,0.16)]"
      >
        <div className="flex flex-col gap-5 p-6">
          <h2 className="text-2xl font-semibold leading-[1.2] tracking-[-0.3px]">
            폴더 삭제
          </h2>
          <p className="text-[var(--text-sub)]">
            &lsquo;{target?.name}&rsquo; 폴더를 정말 삭제할까요?
          </p>
          {deleteError && (
            <p className="text-sm text-[var(--error)]">{deleteError}</p>
          )}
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
              disabled={isPending}
              className="rounded-full disabled:cursor-not-allowed disabled:opacity-30 bg-[var(--error)] px-6 py-2 text-[17px] text-white transition-opacity duration-300 hover:opacity-85"
            >
              삭제
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
