// رابط الـ API — غيّره من ملف .env عن طريق VITE_API_URL لما يبقى عندك سيرفر حقيقي
const API_URL = import.meta.env.VITE_API_URL ?? "/api/posts.json";

export interface Author {
  name: string;
  avatar: string;
  role: string;
}

export interface Post {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: Author;
  image: string;
  date: string;
  readTime: string;
  featured?: boolean;
  tags: string[];
}

export interface Category {
  name: string;
  count: number;
  color: string;
}

export interface BlogResponse {
  posts: Post[];
  categories: Category[];
}

export async function getBlogData(signal?: AbortSignal): Promise<BlogResponse> {
  const res = await fetch(API_URL, { signal });
  if (!res.ok) throw new Error(`فشل تحميل المقالات (${res.status})`);
  return res.json();
}

// تحويل "2026-01-15" إلى "١٥ يناير ٢٠٢٦"
export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("ar-EG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
