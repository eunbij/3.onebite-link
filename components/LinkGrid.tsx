"use client";

import { useRef, useState } from "react";
import { folders, type LinkItem } from "@/lib/mock-data";
import { useFolders } from "./FolderProvider";
import LinkCard from "./LinkCard";

const field =
  "field w-full rounded-[10px] border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[17px]";

export default function LinkGrid({
  links,
  folderName,
}: {
  links: LinkItem[];
  folderName?: string;
}) {
  const { extraFolders, deletedIds, names, getLinks, removeLink, updateLink } =
    useFolders();
  const [target, setTarget] = useState<LinkItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const all = getLinks(links).filter(
    (link) => !folderName || link.folder === folderName,
  );

  const [editTarget, setEditTarget] = useState<LinkItem | null>(null);
  const [form, setForm] = useState({ folder: "", title: "", description: "" });
  const editRef = useRef<HTMLDialogElement>(null);
  const folderOptions = [...folders, ...extraFolders].filter(
    (f) => !deletedIds.includes(f.id),
  );

  const openEdit = (link: LinkItem) => {
    setEditTarget(link);
    setForm({
      folder: link.folder,
      title: link.title,
      description: link.description,
    });
    editRef.current?.showModal();
  };
  const closeEdit = () => editRef.current?.close();
  const submitEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editTarget || !form.title.trim()) return;
    updateLink(editTarget, {
      folder: form.folder,
      title: form.title.trim(),
      description: form.description.trim(),
    });
    closeEdit();
  };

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
            <LinkCard
              key={link.id}
              link={link}
              onEdit={openEdit}
              onDelete={openConfirm}
            />
          ))}
        </div>
      )}
      <dialog
        ref={editRef}
        onClick={(e) => e.target === editRef.current && closeEdit()}
        className="modal m-auto w-[min(480px,calc(100%-48px))] rounded-2xl bg-[var(--bg)] p-0 text-[var(--text)] shadow-[0_8px_40px_rgba(0,0,0,0.16)]"
      >
        <form onSubmit={submitEdit} className="flex flex-col gap-5 p-6">
          <h2 className="text-2xl font-semibold leading-[1.2] tracking-[-0.3px]">
            링크 수정
          </h2>
          <label className="flex flex-col gap-2">
            <span className="text-sm text-[var(--text-sub)]">폴더</span>
            <select
              value={form.folder}
              onChange={(e) => setForm({ ...form, folder: e.target.value })}
              className="field w-full rounded-[10px] border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[17px]"
            >
              {folderOptions.map((f) => (
                <option key={f.id} value={f.name}>
                  {names[f.id] ?? f.name}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-sm text-[var(--text-sub)]">제목</span>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="field w-full rounded-[10px] border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[17px]"
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-sm text-[var(--text-sub)]">설명</span>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className={`${field} resize-none`}
            />
          </label>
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
              disabled={!form.title.trim()}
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
