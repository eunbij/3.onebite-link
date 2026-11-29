"use client";

import type { Folder } from "@/lib/mock-data";

const fieldClass =
  "w-full rounded-lg border border-zinc-300 bg-background px-3 py-2 text-sm dark:border-zinc-700";

export default function NewLinkForm({ folders }: { folders: Folder[] }) {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="flex max-w-xl flex-col gap-5"
    >
      <h1 className="text-xl font-bold">새 링크 추가</h1>
      <label className="flex flex-col gap-2">
        <span className="text-sm font-medium">링크</span>
        <input
          type="url"
          name="url"
          required
          placeholder="https://example.com"
          className={fieldClass}
        />
      </label>
      <label className="flex flex-col gap-2">
        <span className="text-sm font-medium">폴더</span>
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
        className="self-end rounded-lg bg-foreground px-5 py-2 text-sm font-medium text-background transition-opacity hover:opacity-80"
      >
        저장
      </button>
    </form>
  );
}
