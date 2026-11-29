import { Suspense } from "react";
import AppShell from "@/components/AppShell";
import NewLinkForm from "@/components/NewLinkForm";
import { fetchFolders } from "@/lib/queries";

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
