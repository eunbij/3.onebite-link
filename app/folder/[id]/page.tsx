import { Suspense } from "react";
import AppShell from "@/components/AppShell";
import LinkGrid from "@/components/LinkGrid";
import { fetchFolder, fetchFolders, fetchLinks } from "@/lib/queries";

export default function FolderPage({ params }: PageProps<"/folder/[id]">) {
  return (
    <AppShell>
      <Suspense fallback={null}>
        <FolderLinks params={params} />
      </Suspense>
    </AppShell>
  );
}

async function FolderLinks({
  params,
}: {
  params: PageProps<"/folder/[id]">["params"];
}) {
  const { id } = await params;
  const folder = await fetchFolder(id);
  if (!folder) {
    return (
      <p className="py-20 text-center text-[var(--text-sub)]">
        폴더를 찾을 수 없습니다.
      </p>
    );
  }

  const [links, folders] = await Promise.all([
    fetchLinks(folder.id),
    fetchFolders(),
  ]);
  return <LinkGrid links={links} folders={folders} />;
}
