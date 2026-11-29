import type { LinkItem } from "@/lib/mock-data";

export default function LinkCard({ link }: { link: LinkItem }) {
  const host = new URL(link.url).hostname.replace(/^www\./, "");
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="card-hover flex flex-col overflow-hidden rounded-xl bg-[var(--card)] shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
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
      </div>
    </a>
  );
}
