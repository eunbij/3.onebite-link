"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Folder } from "@/lib/mock-data";
import { useFolders } from "./FolderProvider";

const fieldClass =
  "field w-full rounded-[10px] border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[17px] text-[var(--text)]";

export default function NewLinkForm({ folders }: { folders: Folder[] }) {
  const router = useRouter();
  const { extraFolders, deletedIds, names, addLink } = useFolders();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const options = [...folders, ...extraFolders].filter(
    (f) => !deletedIds.includes(f.id),
  );

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const url = String(data.get("url"));
    const folder = options.find((f) => f.id === data.get("folder"));
    if (!folder) return;

    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/og?url=${encodeURIComponent(url)}`);
      const og = await res.json();
      if (!res.ok)
        throw new Error(og.error ?? "링크 정보를 가져오지 못했습니다.");

      addLink({
        url: og.url,
        title: og.title,
        description: og.description,
        image: og.image,
        folder: folder.name,
      });
      router.push(`/folder/${folder.id}`);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "링크 정보를 가져오지 못했습니다.",
      );
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={submit}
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
          {options.map((folder) => (
            <option key={folder.id} value={folder.id}>
              {names[folder.id] ?? folder.name}
            </option>
          ))}
        </select>
      </label>
      {error && (
        <p role="alert" className="text-sm text-[var(--error)]">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={loading}
        className="btn-pill mt-4 self-end rounded-full bg-[var(--accent)] px-6 py-3 text-[17px] text-white disabled:cursor-not-allowed disabled:opacity-30"
      >
        {loading ? "확인 중…" : "확인"}
      </button>
    </form>
  );
}
