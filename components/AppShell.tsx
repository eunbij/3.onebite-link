import { Suspense } from "react";
import { fetchFolders, fetchLinks } from "@/lib/queries";
import Header from "./Header";
import Sidebar from "./Sidebar";

async function SidebarWithFolders() {
  const [folderRows, links] = await Promise.all([
    fetchFolders(),
    fetchLinks(),
  ]);
  const folders = folderRows.map((folder) => ({
    ...folder,
    count: links.filter((link) => link.folderId === folder.id).length,
  }));

  return <Sidebar folders={folders} links={links} />;
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen flex-col">
      <Header />
      <div className="flex min-h-0 flex-1">
        <Suspense
          fallback={
            <aside className="w-60 shrink-0 border-r border-[var(--divider)]" />
          }
        >
          <SidebarWithFolders />
        </Suspense>
        <main className="flex-1 overflow-y-auto px-6 py-10 md:px-12">
          {children}
        </main>
      </div>
    </div>
  );
}
