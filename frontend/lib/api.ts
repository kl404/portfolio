// Strapi API 基础配置
const STRAPI_API_URL =
  process.env.NEXT_PUBLIC_STRAPI_API_URL || "http://localhost:1337";

// Rich text block types
interface RichTextBlock {
  type: string;
  children: Array<{ type: string; text: string }>;
}

// Journal 数据类型定义 (适配 Strapi v5)
export interface Journal {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  content: RichTextBlock[] | string;
  tags?: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  cover_image?: {
    id: number;
    documentId: string;
    name: string;
    url: string;
    alternativeText?: string;
    width: number;
    height: number;
    formats?: {
      thumbnail?: { url: string };
      small?: { url: string };
      medium?: { url: string };
      large?: { url: string };
    };
  };
}

// Work 数据类型定义 (适配 Strapi v5)
export interface Work {
  id: number;
  documentId: string;
  title: string;
  description: string;
  project_url?: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  thumbnail?: {
    id: number;
    documentId: string;
    name: string;
    url: string;
    alternativeText?: string;
    width: number;
    height: number;
    formats?: {
      thumbnail?: { url: string };
      small?: { url: string };
      medium?: { url: string };
      large?: { url: string };
    };
  };
}

// API 响应类型定义
export interface StrapiResponse<T> {
  data: T;
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface StrapiSingleResponse<T> {
  data: T;
  meta: Record<string, unknown>;
}

// 获取所有日志文章列表
export async function getJournals(): Promise<Journal[]> {
  try {
    const res = await fetch(
      `${STRAPI_API_URL}/api/journals?populate=*&sort=publishedAt:desc`
    );

    if (!res.ok) {
      throw new Error(`获取日志列表失败: ${res.status}`);
    }

    const data: StrapiResponse<Journal[]> = await res.json();
    return data.data;
  } catch (error) {
    console.error("获取日志列表时发生错误:", error);
    return [];
  }
}

// 根据 slug 获取单篇日志文章
export async function getJournalBySlug(slug: string): Promise<Journal | null> {
  try {
    const res = await fetch(
      `${STRAPI_API_URL}/api/journals?filters[slug][$eq]=${slug}&populate=*`
    );

    if (!res.ok) {
      throw new Error(`获取日志详情失败: ${res.status}`);
    }

    const data: StrapiResponse<Journal[]> = await res.json();
    return data.data.length > 0 ? data.data[0] : null;
  } catch (error) {
    console.error("获取日志详情时发生错误:", error);
    return null;
  }
}

// 获取所有作品列表
export async function getWorks(): Promise<Work[]> {
  try {
    const res = await fetch(
      `${STRAPI_API_URL}/api/works?populate=*&sort=publishedAt:desc`
    );

    if (!res.ok) {
      throw new Error(`获取作品列表失败: ${res.status}`);
    }

    const data: StrapiResponse<Work[]> = await res.json();
    return data.data;
  } catch (error) {
    console.error("获取作品列表时发生错误:", error);
    return [];
  }
}

// 辅助函数：获取完整的媒体文件 URL
export function getMediaUrl(url: string): string {
  if (url.startsWith("http")) {
    return url;
  }
  return `${STRAPI_API_URL}${url}`;
}

// 辅助函数：获取优化后的图片 URL
export function getOptimizedImageUrl(
  media: Journal["cover_image"] | Work["thumbnail"] | undefined,
  size: "thumbnail" | "small" | "medium" | "large" = "medium"
): string {
  // 如果没有图片，返回占位符
  if (!media) {
    return "/api/placeholder/400/300";
  }

  // 尝试获取指定尺寸的图片
  if (media.formats?.[size]) {
    return getMediaUrl(media.formats[size]!.url);
  }

  // 回退到原图
  return getMediaUrl(media.url);
}

// 辅助函数：检查是否有图片
export function hasImage(
  media: Journal["cover_image"] | Work["thumbnail"] | undefined
): boolean {
  return !!media && !!media.url;
}

// 辅助函数：格式化日期
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
