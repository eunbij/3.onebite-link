"use client";

import { useRef, useState } from "react";
import { useFolders } from "./FolderProvider";

export default function NewFolderButton() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [name, setName] = useState("");
  const { addFolder } = useFolders();

  const close = () => {
    dialogRef.current?.close();
    setName("");
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    addFolder(trimmed);
    close();
  };

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="link-hover px-3 py-1 text-sm text-[var(--accent)]"
      >
        + 새 폴더
      </button>
      <dialog
        ref={dialogRef}
        onClose={() => setName("")}
        onClick={(e) => e.target === dialogRef.current && close()}
        className="modal m-auto w-[min(420px,calc(100%-48px))] rounded-2xl bg-[var(--bg)] p-0 text-[var(--text)] shadow-[0_8px_40px_rgba(0,0,0,0.16)]"
      >
        <form onSubmit={submit} className="flex flex-col gap-5 p-6">
          <h2 className="text-2xl font-semibold leading-[1.2] tracking-[-0.3px]">
            새 폴더
          </h2>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="폴더 이름"
            maxLength={30}
            autoFocus
            className="field w-full rounded-[10px] border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[17px]"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={close}
              className="link-hover px-4 py-2 text-[17px] text-[var(--accent)]"
            >
              취소
            </button>
            <button
              type="submit"
              disabled={!name.trim()}
              className="btn-pill rounded-full bg-[var(--accent)] px-6 py-2 text-[17px] text-white disabled:cursor-not-allowed disabled:opacity-30"
            >
              저장
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
