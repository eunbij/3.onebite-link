export type Folder = { id: string; name: string; count: number };
export type LinkItem = {
  id: string;
  title: string;
  description: string;
  url: string;
  folder: string;
  image?: string | null;
};

export const folders: Folder[] = [
  { id: "dev", name: "개발", count: 5 },
  { id: "design", name: "디자인", count: 3 },
  { id: "reading", name: "읽을거리", count: 2 },
  { id: "etc", name: "기타", count: 2 },
];

export const links: LinkItem[] = [
  { id: "1", title: "Next.js 공식 문서", description: "App Router, 서버 컴포넌트, 데이터 패칭 가이드", url: "https://nextjs.org/docs", folder: "개발" },
  { id: "2", title: "Tailwind CSS", description: "유틸리티 퍼스트 CSS 프레임워크", url: "https://tailwindcss.com", folder: "개발" },
  { id: "3", title: "React 공식 문서", description: "React 19 새로운 기능과 레퍼런스", url: "https://react.dev", folder: "개발" },
  { id: "4", title: "Figma 커뮤니티", description: "디자인 리소스와 템플릿 모음", url: "https://www.figma.com/community", folder: "디자인" },
  { id: "5", title: "Dribbble", description: "디자이너를 위한 영감 갤러리", url: "https://dribbble.com", folder: "디자인" },
  { id: "6", title: "MDN Web Docs", description: "웹 기술 레퍼런스의 표준", url: "https://developer.mozilla.org", folder: "개발" },
  { id: "7", title: "Hacker News", description: "개발자 커뮤니티 뉴스 모음", url: "https://news.ycombinator.com", folder: "읽을거리" },
  { id: "8", title: "A List Apart", description: "웹 디자인과 개발에 관한 아티클", url: "https://alistapart.com", folder: "읽을거리" },
];
