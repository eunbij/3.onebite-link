"use client";

import { createContext, useContext, useState } from "react";
import type { Folder, LinkItem } from "@/lib/mock-data";

export type LinkPatch = Pick<LinkItem, "folder" | "title" | "description">;

type Ctx = {
  extraFolders: Folder[];
  addFolder: (name: string) => Folder;
  deletedIds: string[];
  removeFolder: (id: string) => void;
  addedLinks: LinkItem[];
  addLink: (link: Omit<LinkItem, "id">) => void;
  deletedLinks: LinkItem[];
  getLinks: (base: LinkItem[]) => LinkItem[];
  updateLink: (link: LinkItem, patch: LinkPatch) => void;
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

  const [edits, setEdits] = useState<Record<string, LinkPatch>>({});

  const updateLink = (link: LinkItem, patch: LinkPatch) => {
    if (link.id.startsWith("added-")) {
      setAddedLinks((prev) =>
        prev.map((l) => (l.id === link.id ? { ...l, ...patch } : l)),
      );
    } else {
      setEdits((prev) => ({ ...prev, [link.id]: patch }));
    }
  };

  // 추가된 링크 + 기본 링크에 수정/삭제를 반영한 최종 목록
  const getLinks = (base: LinkItem[]) =>
    [...addedLinks, ...base]
      .map((l) => ({ ...l, ...edits[l.id] }))
      .filter((l) => !deletedLinks.some((d) => d.id === l.id));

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
    <FolderContext
      value={{
        extraFolders,
        addFolder,
        deletedIds,
        removeFolder,
        names,
        renameFolder,
        addedLinks,
        addLink,
        deletedLinks,
        removeLink,
        getLinks,
        updateLink,
      }}
    >
      {children}
    </FolderContext>
  );
}
