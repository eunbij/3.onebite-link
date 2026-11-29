import { Suspense } from "react";
import AppShell from "@/components/AppShell";
import ExtraFolderView from "@/components/ExtraFolderView";
import LinkGrid from "@/components/LinkGrid";
import { folders, links } from "@/lib/mock-data";

export function generateStaticParams() {
  return folders.map((folder) => ({ id: folder.id }));
}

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
  const folder = folders.find((f) => f.id === id);
  if (!folder) return <ExtraFolderView id={id} />;

  return (
    <LinkGrid
      links={links.filter((link) => link.folder === folder.name)}
      folderName={folder.name}
    />
  );
}
