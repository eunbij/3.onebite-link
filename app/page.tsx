import { Suspense } from "react";
import AppShell from "@/components/AppShell";
import LinkGrid from "@/components/LinkGrid";
import { fetchLinks } from "@/lib/queries";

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
  return <LinkGrid links={await fetchLinks()} />;
}
