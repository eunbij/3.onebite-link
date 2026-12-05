import { cookies } from "next/headers";
import { io } from "next/cache";
import { createClient } from "@/utils/supabase/server";
import type { Folder, LinkItem } from "@/lib/mock-data";

// 로그인 세션 검증에서 Date.now()를 쓰므로, 프리렌더링에서 제외하기 위해 io()를 먼저 호출한다.
async function getSupabase() {
  const cookieStore = await cookies();
  await io();
  const supabase = createClient(cookieStore);
  // 현재 로그인한 사용자의 데이터만 불러오기 위해 사용자 id를 함께 반환한다.
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return { supabase, userId: user?.id ?? null };
}

export async function fetchFolders(): Promise<Pick<Folder, "id" | "name">[]> {
  const { supabase, userId } = await getSupabase();
  if (!userId) return [];
  const { data } = await supabase
    .from("folders")
    .select("id, name")
    .eq("user_id", userId)
    .order("id", { ascending: true });
  return (data ?? []).map((f) => ({ id: String(f.id), name: f.name }));
}

export async function fetchFolder(id: string) {
  const numeric = Number(id);
  if (!Number.isInteger(numeric)) return null;
  const { supabase, userId } = await getSupabase();
  if (!userId) return null;
  const { data } = await supabase
    .from("folders")
    .select("id, name")
    .eq("id", numeric)
    .eq("user_id", userId)
    .maybeSingle();
  return data ? { id: String(data.id), name: data.name as string } : null;
}

// folderId를 주면 해당 폴더의 링크만, 없으면 전체 링크를 최신순으로 가져온다.
export async function fetchLinks(folderId?: string): Promise<LinkItem[]> {
  const { supabase, userId } = await getSupabase();
  if (!userId) return [];
  let query = supabase
    .from("links")
    .select(
      "id, url, title, description, thumbnail_url, folder_id, folders(name)",
    )
    .eq("user_id", userId)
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
    folders: { name: string } | null;
  }[];
  return rows.map((row) => ({
    id: String(row.id),
    url: row.url,
    title: row.title || row.url,
    description: row.description ?? "",
    image: row.thumbnail_url,
    folder: row.folders?.name ?? "",
    folderId: row.folder_id === null ? null : String(row.folder_id),
  }));
}
