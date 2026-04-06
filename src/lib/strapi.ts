import { Article, StrapiResponse, Testimonial } from "@/types/blog";

const STRAPI_URL = import.meta.env.VITE_STRAPI_URL || "http://localhost:1337";

/**
 * Helper to construct the full URL for Strapi media assets
 */
export function getStrapiMedia(url: string | null | undefined) {
  if (!url) return null;
  if (url.startsWith("http") || url.startsWith("//")) {
    return url;
  }
  return `${STRAPI_URL}${url}`;
}

/**
 * Fetch all articles from Strapi
 */
export async function getArticles(): Promise<StrapiResponse<Article[]>> {
  const url = new URL("/api/articles", STRAPI_URL);
  
  // Populate related fields like coverImage and category
  url.searchParams.append("populate", "coverImage");
  url.searchParams.append("populate", "category");
  url.searchParams.append("sort", "publishedAt:desc");

  const res = await fetch(url.toString());
  if (!res.ok) {
    throw new Error(`Failed to fetch articles: ${res.statusText}`);
  }
  
  return res.json();
}

/**
 * Fetch a single article by its documentId or slug
 */
export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const url = new URL("/api/articles", STRAPI_URL);
  
  url.searchParams.append("filters[slug][$eq]", slug);
  url.searchParams.append("populate", "coverImage");
  url.searchParams.append("populate", "category");

  const res = await fetch(url.toString());
  if (!res.ok) {
    throw new Error(`Failed to fetch article: ${res.statusText}`);
  }
  
  const json: StrapiResponse<Article[]> = await res.json();
  if (json.data && json.data.length > 0) {
    return json.data[0];
  }
  
  return null;
}

/**
 * Fetch all testimonials from Strapi
 */
export async function getTestimonials(): Promise<StrapiResponse<Testimonial[]>> {
  const url = new URL("/api/testimonials", STRAPI_URL);
  
  // optionally sort by creation date
  url.searchParams.append("sort", "createdAt:asc");
  // ensure we get enough for the infinite slider
  url.searchParams.append("pagination[limit]", "100");

  const res = await fetch(url.toString());
  if (!res.ok) {
    throw new Error(`Failed to fetch testimonials: ${res.statusText}`);
  }
  
  return res.json();
}
