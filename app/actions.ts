"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { createClient } from "@/utils/supabase/server";

export async function addFolder(name: string): Promise<{ error?: string }> {
  const trimmed = name.trim();
  if (!trimmed) return { error: "폴더 이름을 입력해주세요" };

  const supabase = createClient(await cookies());
  const { error } = await supabase.from("folders").insert({ name: trimmed });
  if (error) return { error: "폴더를 추가하지 못했어요" };

  revalidatePath("/", "layout");
  return {};
}

export async function renameFolder(
  id: string,
  name: string,
): Promise<{ error?: string }> {
  const trimmed = name.trim();
  if (!trimmed) return { error: "폴더 이름을 입력해주세요" };

  const supabase = createClient(await cookies());
  const { error } = await supabase
    .from("folders")
    .update({ name: trimmed })
    .eq("id", Number(id));
  if (error) return { error: "폴더 이름을 수정하지 못했어요" };

  revalidatePath("/", "layout");
  return {};
}

export async function deleteFolder(id: string): Promise<{ error?: string }> {
  const supabase = createClient(await cookies());
  const { error } = await supabase.from("folders").delete().eq("id", Number(id));
  if (error) return { error: "폴더를 삭제하지 못했어요" };

  revalidatePath("/", "layout");
  return {};
}

export async function addLink(input: {
  url: string;
  title: string;
  description: string;
  image: string | null;
  folderId: string;
}): Promise<{ error?: string }> {
  const folderId = Number(input.folderId);
  if (!input.url || !Number.isInteger(folderId)) {
    return { error: "링크를 추가하지 못했어요" };
  }

  const supabase = createClient(await cookies());
  const { error } = await supabase.from("links").insert({
    url: input.url,
    title: input.title || null,
    description: input.description || null,
    thumbnail_url: input.image,
    folder_id: folderId,
  });
  if (error) return { error: "링크를 추가하지 못했어요" };

  revalidatePath("/", "layout");
  return {};
}

export async function updateLink(
  id: string,
  input: { title: string; description: string; folderId: string },
): Promise<{ error?: string }> {
  const linkId = Number(id);
  const title = input.title.trim();
  if (!Number.isInteger(linkId) || !title) {
    return { error: "링크를 수정하지 못했어요" };
  }

  const supabase = createClient(await cookies());
  const { error } = await supabase
    .from("links")
    .update({
      title,
      description: input.description.trim() || null,
      folder_id: input.folderId ? Number(input.folderId) : null,
    })
    .eq("id", linkId);
  if (error) return { error: "링크를 수정하지 못했어요" };

  revalidatePath("/", "layout");
  return {};
}

export async function deleteLink(id: string): Promise<{ error?: string }> {
  const linkId = Number(id);
  if (!Number.isInteger(linkId)) return { error: "링크를 삭제하지 못했어요" };

  const supabase = createClient(await cookies());
  const { error } = await supabase.from("links").delete().eq("id", linkId);
  if (error) return { error: "링크를 삭제하지 못했어요" };

  revalidatePath("/", "layout");
  return {};
}
