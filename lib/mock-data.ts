export type Folder = { id: string; name: string; count: number };
export type LinkItem = {
  id: string;
  title: string;
  description: string;
  url: string;
  folder: string;
  folderId: string | null;
  image?: string | null;
};

export const folders: Folder[] = [
  { id: "dev", name: "개발", count: 5 },
  { id: "design", name: "디자인", count: 3 },
  { id: "reading", name: "읽을거리", count: 2 },
  { id: "etc", name: "기타", count: 2 },
];
