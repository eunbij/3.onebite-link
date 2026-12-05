import { cookies } from "next/headers";
import { io } from "next/cache";
import { createClient } from "@/utils/supabase/server";
import type { Folder, LinkItem } from "@/lib/mock-data";

// 로그인 세션 검증에서 Date.now()를 쓰므로, 프리렌더링에서 제외하기 위해 io()를 먼저 호출한다.
async function getSupabase() {
  const cookieStore = await cookies();
  await io();
  return createClient(cookieStore);
}

export async function fetchFolders(): Promise<Pick<Folder, "id" | "name">[]> {
  const supabase = await getSupabase();
  const { data } = await supabase
    .from("folder")
    .select("id, name")
    .order("id", { ascending: true });
  return (data ?? []).map((f) => ({ id: String(f.id), name: f.name }));
}

export async function fetchFolder(id: string) {
  const numeric = Number(id);
  if (!Number.isInteger(numeric)) return null;
  const supabase = await getSupabase();
  const { data } = await supabase
    .from("folder")
    .select("id, name")
    .eq("id", numeric)
    .maybeSingle();
  return data ? { id: String(data.id), name: data.name as string } : null;
}

// folderId를 주면 해당 폴더의 링크만, 없으면 전체 링크를 최신순으로 가져온다.
export async function fetchLinks(folderId?: string): Promise<LinkItem[]> {
  const supabase = await getSupabase();
  let query = supabase
    .from("link")
    .select("id, url, title, description, thumbnail_url, folder_id, folder(name)")
    .order("id", { ascending: false });
  if (folderId) query = query.eq("folder_id", Number(folderId));

  const { data } = await query;
  // 외래키 조인은 단일 객체로 오지만 타입은 배열로 추론되어 단언한다.
  const rows = (data ?? []) as unknown as {
    id: number;
    url: string;
    title: string | null;
    description: string | null;
    thumbnail_url: string | null;
    folder_id: number | null;
    folder: { name: string } | null;
  }[];
  return rows.map((row) => ({
    id: String(row.id),
    url: row.url,
    title: row.title || row.url,
    description: row.description ?? "",
    image: row.thumbnail_url,
    folder: row.folder?.name ?? "",
    folderId: row.folder_id === null ? null : String(row.folder_id),
  }));
}
