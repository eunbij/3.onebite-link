import type { Metadata } from "next";
import { Suspense } from "react";
import AppShell from "@/components/AppShell";
import NewLinkForm from "@/components/NewLinkForm";
import { fetchFolders } from "@/lib/queries";

export const metadata: Metadata = {
  title: "링크 추가",
  description: "새 링크를 저장하고 폴더로 정리하세요.",
};

export default function NewLinkPage() {
  return (
    <AppShell>
      <Suspense fallback={null}>
        <NewLinkFormWithFolders />
      </Suspense>
    </AppShell>
  );
}

async function NewLinkFormWithFolders() {
  return <NewLinkForm folders={await fetchFolders()} />;
}
