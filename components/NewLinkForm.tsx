"use client";

import type { Folder } from "@/lib/mock-data";

const fieldClass =
  "field w-full rounded-[10px] border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[17px] text-[var(--text)]";

export default function NewLinkForm({ folders }: { folders: Folder[] }) {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="mx-auto flex max-w-[680px] flex-col gap-5 pt-8"
    >
      <h1 className="mb-4 text-[40px] font-semibold leading-[1.1] tracking-[-0.5px] text-[var(--text)]">
        새 링크 추가
      </h1>
      <label className="flex flex-col gap-2">
        <span className="text-sm text-[var(--text-sub)]">링크</span>
        <input
          type="url"
          name="url"
          required
          placeholder="https://example.com"
          className={fieldClass}
        />
      </label>
      <label className="flex flex-col gap-2">
        <span className="text-sm text-[var(--text-sub)]">폴더</span>
        <select name="folder" defaultValue="" required className={fieldClass}>
          <option value="" disabled>
            폴더를 선택하세요
          </option>
          {folders.map((folder) => (
            <option key={folder.id} value={folder.id}>
              {folder.name}
            </option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        className="btn-pill mt-4 self-end rounded-full bg-[var(--accent)] px-6 py-3 text-[17px] text-white"
      >
        저장
      </button>
    </form>
  );
}
