"use client";

import type { LinkItem } from "@/lib/mock-data";

export default function LinkCard({
  link,
  onEdit,
  onDelete,
}: {
  link: LinkItem;
  onEdit: (link: LinkItem) => void;
  onDelete: (link: LinkItem) => void;
}) {
  const host = new URL(link.url).hostname.replace(/^www\./, "");
  return (
    <div className="card-wrap relative flex">
      <a
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        className="card-hover flex w-full flex-col overflow-hidden rounded-xl bg-[var(--card)] shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
      >
        {link.image && (
          // 외부 도메인의 임의 이미지라 next/image 대신 <img>를 사용한다.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={link.image}
            alt=""
            loading="lazy"
            referrerPolicy="no-referrer"
            className="aspect-[1.91/1] w-full bg-[var(--badge)] object-cover"
          />
        )}
        <div className="flex flex-1 flex-col gap-3 p-6">
          {link.folder && (
            <span className="w-fit rounded-full bg-[var(--badge)] px-3 py-1 text-[13px] text-[var(--text)]">
              {link.folder}
            </span>
          )}
          <h3 className="truncate text-[17px] font-semibold tracking-[-0.2px] text-[var(--text)]">
            {link.title}
          </h3>
          <p className="line-clamp-2 text-sm leading-[1.4] text-[var(--text-sub)]">
            {link.description}
          </p>
          <span className="mt-auto truncate pt-2 text-[13px] text-[var(--text-sub)]">
            {host}
          </span>
        </div>
      </a>
      <button
        type="button"
        aria-label={`${link.title} 링크 수정`}
        onClick={() => onEdit(link)}
        className="delete-btn edit-btn absolute top-3 right-12 flex size-8 items-center justify-center rounded-full bg-white/90 text-[var(--text-sub)] shadow-[0_1px_3px_rgba(0,0,0,0.15)]"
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
        aria-label={`${link.title} 링크 삭제`}
        onClick={() => onDelete(link)}
        className="delete-btn absolute top-3 right-3 flex size-8 items-center justify-center rounded-full bg-white/90 text-[var(--text-sub)] shadow-[0_1px_3px_rgba(0,0,0,0.15)]"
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
    </div>
  );
}
