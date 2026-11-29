import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/utils';

export type BlogPost = CollectionEntry<'blog'>;

export interface PostWithMeta extends BlogPost {
  slug: string;
  lang: Lang;
  readingTimeMinutes: number;
}

/**
 * Calculates estimated reading time in minutes from markdown body.
 */
export function calculateReadingTime(content: string = ''): number {
  const clean = content
    .replace(/```[\s\S]*?```/g, '') // Remove code blocks from words count calculation
    .replace(/[#*`_~\[\]()>-]/g, ' ')
    .trim();
  const words = clean.split(/\s+/).filter(Boolean).length;
  // Code reading takes time too, add base buffer
  return Math.max(1, Math.ceil(words / 200));
}

/**
 * Normalizes entry ID into { lang, slug }
 * Example: "es/optimizando-apis-fastapi-python" -> { lang: 'es', slug: 'optimizando-apis-fastapi-python' }
 */
export function parsePostId(id: string): { lang: Lang; slug: string } {
  const parts = id.split('/');
  if (parts.length > 1 && (parts[0] === 'es' || parts[0] === 'en')) {
    return {
      lang: parts[0] as Lang,
      slug: parts.slice(1).join('/'),
    };
  }
  return {
    lang: 'es',
    slug: id,
  };
}

/**
 * Retrieves all published blog posts for a given language, sorted by date (newest first).
 */
export async function getBlogPostsForLang(lang: Lang): Promise<PostWithMeta[]> {
  const allPosts = await getCollection('blog', (entry) => {
    // In production, skip drafts
    if (import.meta.env.PROD && entry.data.draft) return false;
    const { lang: entryLang } = parsePostId(entry.id);
    return entryLang === lang;
  });

  const postsWithMeta: PostWithMeta[] = allPosts.map((post) => {
    const { slug } = parsePostId(post.id);
    const readingTimeMinutes = calculateReadingTime(post.body);
    return {
      ...post,
      slug,
      lang,
      readingTimeMinutes,
    };
  });

  return postsWithMeta.sort(
    (a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime()
  );
}

/**
 * Finds related posts by shared tags, excluding the current post.
 */
export function getRelatedPosts(
  currentPost: PostWithMeta,
  allPosts: PostWithMeta[],
  limit: number = 2
): PostWithMeta[] {
  const currentTags = new Set(currentPost.data.tags || []);
  if (currentTags.size === 0) {
    return allPosts
      .filter((p) => p.slug !== currentPost.slug)
      .slice(0, limit);
  }

  const scored = allPosts
    .filter((p) => p.slug !== currentPost.slug)
    .map((post) => {
      const matchCount = (post.data.tags || []).filter((tag) =>
        currentTags.has(tag)
      ).length;
      return { post, matchCount };
    })
    .sort((a, b) => b.matchCount - a.matchCount || b.post.data.pubDate.getTime() - a.post.data.pubDate.getTime());

  return scored.slice(0, limit).map((s) => s.post);
}

/**
 * Extract all unique tags with count for a given list of posts.
 */
export function getTagsWithCount(posts: PostWithMeta[]): { tag: string; count: number }[] {
  const tagCount = new Map<string, number>();

  posts.forEach((post) => {
    (post.data.tags || []).forEach((tag) => {
      tagCount.set(tag, (tagCount.get(tag) || 0) + 1);
    });
  });

  return Array.from(tagCount.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

/**
 * Format a Date object according to language.
 */
export function formatBlogDate(date: Date, lang: Lang): string {
  const locale = lang === 'es' ? 'es-ES' : 'en-US';
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}
