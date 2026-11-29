import dns from "node:dns/promises";
import net from "node:net";

const MAX_BYTES = 1024 * 1024;
const MAX_REDIRECTS = 3;

function isPrivateIp(ip: string): boolean {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split(".").map(Number);
    return (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 100 && b >= 64 && b <= 127) ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      a >= 224
    );
  }
  const v6 = ip.toLowerCase();
  if (v6.startsWith("::ffff:")) return isPrivateIp(v6.slice(7));
  return (
    v6 === "::" ||
    v6 === "::1" ||
    v6.startsWith("fc") ||
    v6.startsWith("fd") ||
    v6.startsWith("fe80")
  );
}

// SSRF 방지: http(s)만 허용하고, 내부망 주소로 해석되는 호스트는 차단한다.
async function assertSafeUrl(url: URL) {
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("http/https 주소만 사용할 수 있습니다.");
  }
  const host = url.hostname.replace(/^\[|\]$/g, "");
  const addresses = net.isIP(host)
    ? [{ address: host }]
    : await dns.lookup(host, { all: true });
  if (addresses.length === 0 || addresses.some((a) => isPrivateIp(a.address))) {
    throw new Error("접근할 수 없는 주소입니다.");
  }
}

async function fetchHtml(startUrl: URL): Promise<{ html: string; url: URL }> {
  let url = startUrl;
  for (let i = 0; i <= MAX_REDIRECTS; i++) {
    await assertSafeUrl(url);
    const res = await fetch(url, {
      redirect: "manual",
      signal: AbortSignal.timeout(8000),
      headers: {
        "user-agent": "Mozilla/5.0 (compatible; OnebiteLinkBot/1.0)",
        accept: "text/html,application/xhtml+xml",
      },
    });
    if (res.status >= 300 && res.status < 400) {
      const location = res.headers.get("location");
      if (!location) throw new Error("잘못된 리디렉션입니다.");
      url = new URL(location, url);
      continue;
    }
    if (!res.ok)
      throw new Error(`페이지를 불러오지 못했습니다. (${res.status})`);
    const type = res.headers.get("content-type") ?? "";
    if (!type.includes("html")) return { html: "", url };

    const reader = res.body?.getReader();
    const decoder = new TextDecoder();
    let html = "";
    let bytes = 0;
    while (reader) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.length;
      html += decoder.decode(value, { stream: true });
      if (bytes > MAX_BYTES || /<\/head>/i.test(html)) {
        await reader.cancel();
        break;
      }
    }
    return { html, url };
  }
  throw new Error("리디렉션이 너무 많습니다.");
}

function decodeEntities(s: string) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .trim();
}

function parseMeta(html: string) {
  const meta: Record<string, string> = {};
  for (const tag of html.match(/<meta\s[^>]*>/gi) ?? []) {
    const key = /(?:property|name)\s*=\s*["']([^"']+)["']/i.exec(tag)?.[1];
    const content = /content\s*=\s*(?:"([^"]*)"|'([^']*)')/i.exec(tag);
    const value = content?.[1] ?? content?.[2];
    if (key && value !== undefined && !(key.toLowerCase() in meta)) {
      meta[key.toLowerCase()] = decodeEntities(value);
    }
  }
  const title = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)?.[1];
  return { meta, title: title ? decodeEntities(title) : "" };
}

export async function GET(request: Request) {
  const raw = new URL(request.url).searchParams.get("url");
  if (!raw) {
    return Response.json(
      { error: "url 파라미터가 필요합니다." },
      { status: 400 },
    );
  }

  let target: URL;
  try {
    target = new URL(raw);
  } catch {
    return Response.json({ error: "올바른 URL이 아닙니다." }, { status: 400 });
  }

  try {
    const { html, url } = await fetchHtml(target);
    const { meta, title } = parseMeta(html);

    const image = meta["og:image"] || meta["twitter:image"] || "";
    let imageUrl: string | null = null;
    if (image) {
      try {
        const abs = new URL(image, url);
        if (abs.protocol === "http:" || abs.protocol === "https:") {
          imageUrl = abs.href;
        }
      } catch {}
    }

    return Response.json({
      url: target.href,
      title: meta["og:title"] || meta["twitter:title"] || title || url.hostname,
      description: meta["og:description"] || meta["description"] || "",
      image: imageUrl,
    });
  } catch (e) {
    const message = e instanceof Error ? e.message : "알 수 없는 오류";
    return Response.json({ error: message }, { status: 502 });
  }
}
