"use client";

import type { LinkItem } from "@/lib/mock-data";
import { useFolders } from "./FolderProvider";
import SidebarItem from "./SidebarItem";

export default function AllLinkItem({ links }: { links: LinkItem[] }) {
  const { getLinks } = useFolders();
  return <SidebarItem label="ALL" href="/" count={getLinks(links).length} />;
}
