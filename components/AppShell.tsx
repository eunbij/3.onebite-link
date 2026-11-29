import { Suspense } from "react";
import { cookies } from "next/headers";
import { links } from "@/lib/mock-data";
import { createClient } from "@/utils/supabase/server";
import Header from "./Header";
import Sidebar from "./Sidebar";

async function SidebarWithFolders() {
  const supabase = createClient(await cookies());
  const { data } = await supabase
    .from("folder")
    .select("id, name")
    .order("id", { ascending: true });

  const folders = (data ?? []).map((folder) => ({
    id: String(folder.id),
    name: folder.name,
    count: links.filter((link) => link.folder === folder.name).length,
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
