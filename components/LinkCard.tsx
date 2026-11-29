import type { LinkItem } from "@/lib/mock-data";

export default function LinkCard({ link }: { link: LinkItem }) {
  const host = new URL(link.url).hostname.replace(/^www\./, "");
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="card-hover flex flex-col gap-3 rounded-xl bg-[var(--card)] p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
    >
      <span className="w-fit rounded-full bg-[var(--badge)] px-3 py-1 text-[13px] text-[var(--text)]">
        {link.folder}
      </span>
      <h3 className="truncate text-[17px] font-semibold tracking-[-0.2px] text-[var(--text)]">
        {link.title}
      </h3>
      <p className="line-clamp-2 text-sm leading-[1.4] text-[var(--text-sub)]">
        {link.description}
      </p>
      <span className="mt-auto truncate pt-2 text-[13px] text-[var(--text-sub)]">
        {host}
      </span>
    </a>
  );
}
