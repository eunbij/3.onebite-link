import { Suspense } from "react";
import AppShell from "@/components/AppShell";
import LinkGrid from "@/components/LinkGrid";
import { fetchFolders, fetchLinks } from "@/lib/queries";

export default function Home() {
  return (
    <AppShell>
      <Suspense fallback={null}>
        <AllLinks />
      </Suspense>
    </AppShell>
  );
}

async function AllLinks() {
  const [links, folders] = await Promise.all([fetchLinks(), fetchFolders()]);
  return <LinkGrid links={links} folders={folders} />;
}
