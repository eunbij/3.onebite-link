import { Suspense } from "react";
import { folders, links } from "@/lib/mock-data";
import Header from "./Header";
import Sidebar from "./Sidebar";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const foldersWithCount = folders.map((folder) => ({
    ...folder,
    count: links.filter((link) => link.folder === folder.name).length,
  }));

  return (
    <div className="flex h-screen flex-col">
      <Header />
      <div className="flex min-h-0 flex-1">
        <Suspense
          fallback={
            <aside className="w-60 shrink-0 border-r border-[var(--divider)]" />
          }
        >
          <Sidebar folders={foldersWithCount} links={links} />
        </Suspense>
        <main className="flex-1 overflow-y-auto px-6 py-10 md:px-12">
          {children}
        </main>
      </div>
    </div>
  );
}
