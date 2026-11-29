"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { createClient } from "@/utils/supabase/server";

export async function addFolder(name: string): Promise<{ error?: string }> {
  const trimmed = name.trim();
  if (!trimmed) return { error: "폴더 이름을 입력해주세요" };

  const supabase = createClient(await cookies());
  const { error } = await supabase.from("folder").insert({ name: trimmed });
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
    .from("folder")
    .update({ name: trimmed })
    .eq("id", Number(id));
  if (error) return { error: "폴더 이름을 수정하지 못했어요" };

  revalidatePath("/", "layout");
  return {};
}

export async function deleteFolder(id: string): Promise<{ error?: string }> {
  const supabase = createClient(await cookies());
  const { error } = await supabase.from("folder").delete().eq("id", Number(id));
  if (error) return { error: "폴더를 삭제하지 못했어요" };

  revalidatePath("/", "layout");
  return {};
}
