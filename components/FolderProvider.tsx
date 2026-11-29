"use client";

import { createContext, useContext, useState } from "react";
import type { Folder } from "@/lib/mock-data";

type Ctx = {
  extraFolders: Folder[];
  addFolder: (name: string) => Folder;
  deletedIds: string[];
  removeFolder: (id: string) => void;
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
    <FolderContext value={{ extraFolders, addFolder, deletedIds, removeFolder }}>
      {children}
    </FolderContext>
  );
}
