"use client";

import { createContext, useContext, useState } from "react";
import type { Folder, LinkItem } from "@/lib/mock-data";

type Ctx = {
  extraFolders: Folder[];
  addFolder: (name: string) => Folder;
  deletedIds: string[];
  removeFolder: (id: string) => void;
  addedLinks: LinkItem[];
  addLink: (link: Omit<LinkItem, "id">) => void;
  deletedLinks: LinkItem[];
  removeLink: (link: LinkItem) => void;
  names: Record<string, string>;
  renameFolder: (id: string, name: string) => void;
};

const FolderContext = createContext<Ctx | null>(null);

export function useFolders() {
  const ctx = useContext(FolderContext);
  if (!ctx) throw new Error("FolderProvider가 필요합니다");
  return ctx;
}

export default function FolderProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [extraFolders, setExtraFolders] = useState<Folder[]>([]);

  const [deletedIds, setDeletedIds] = useState<string[]>([]);

  const [names, setNames] = useState<Record<string, string>>({});

  const renameFolder = (id: string, name: string) =>
    setNames((prev) => ({ ...prev, [id]: name }));

  const [addedLinks, setAddedLinks] = useState<LinkItem[]>([]);

  const addLink = (link: Omit<LinkItem, "id">) =>
    setAddedLinks((prev) => [{ ...link, id: `added-${Date.now()}` }, ...prev]);

  const [deletedLinks, setDeletedLinks] = useState<LinkItem[]>([]);

  const removeLink = (link: LinkItem) => {
    if (link.id.startsWith("added-")) {
      setAddedLinks((prev) => prev.filter((l) => l.id !== link.id));
    } else {
      setDeletedLinks((prev) => [...prev, link]);
    }
  };

  const removeFolder = (id: string) => {
    setExtraFolders((prev) => prev.filter((f) => f.id !== id));
    setDeletedIds((prev) => [...prev, id]);
  };

  const addFolder = (name: string) => {
    const folder: Folder = { id: `custom-${Date.now()}`, name, count: 0 };
    setExtraFolders((prev) => [...prev, folder]);
    return folder;
  };

  return (
    <FolderContext value={{ extraFolders, addFolder, deletedIds, removeFolder, names, renameFolder, addedLinks, addLink, deletedLinks, removeLink }}>
      {children}
    </FolderContext>
  );
}
