"use client";

import { useFolders } from "./FolderProvider";
import SidebarItem from "./SidebarItem";

export default function AllLinkItem({ total }: { total: number }) {
  const { addedLinks } = useFolders();
  return <SidebarItem label="ALL" href="/" count={total + addedLinks.length} />;
}
