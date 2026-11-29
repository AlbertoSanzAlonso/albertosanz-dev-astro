import React, { useState, useMemo } from 'react';
import type { Lang } from '../i18n/utils';

export interface SerializedPost {
  slug: string;
  title: string;
  description: string;
  pubDate: string; // ISO string
  formattedDate: string;
  author: string;
  authorRole: string;
  tags: string[];
  readingTimeMinutes: number;
  featured?: boolean;
}

interface BlogViewProps {
  lang: Lang;
  posts: SerializedPost[];
  allTags: { tag: string; count: number }[];
  translations: {
    searchPlaceholder: string;
    filterByTag: string;
    allPosts: string;
    featured: string;
    readTime: string;
    publishedOn: string;
    noPosts: string;
    author: string;
    readArticle: string;
  };
}

export const BlogView: React.FC<BlogViewProps> = ({
  lang,
  posts,
  allTags,
  translations,
}) => {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const prefix = lang === 'es' ? '' : '/en';

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesTag = !selectedTag || post.tags.includes(selectedTag);

      const query = searchQuery.trim().toLowerCase();
      if (!query) return matchesTag;

      const inTitle = post.title.toLowerCase().includes(query);
      const inDesc = post.description.toLowerCase().includes(query);
      const inTags = post.tags.some((t) => t.toLowerCase().includes(query));

      return matchesTag && (inTitle || inDesc || inTags);
    });
  }, [posts, selectedTag, searchQuery]);

  return (
    <div class="space-y-10">
      {/* Search & Tag Filter Controls */}
      <div class="bg-surface/60 border border-border rounded-2xl p-6 sm:p-8 backdrop-blur-sm shadow-xl space-y-6">
        {/* Search Bar */}
        <div class="relative max-w-2xl mx-auto">
          <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-text-secondary">
            <svg
              class="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={translations.searchPlaceholder}
            class="w-full pl-11 pr-10 py-3.5 bg-background border border-border rounded-xl text-text placeholder-text-secondary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm sm:text-base"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              class="absolute inset-y-0 right-0 pr-3.5 flex items-center text-text-secondary hover:text-text cursor-pointer"
              aria-label="Clear search"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        {/* Tag Pills */}
        <div class="flex flex-wrap items-center justify-center gap-2 pt-2">
          <button
            type="button"
            onClick={() => setSelectedTag(null)}
            class={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer border ${
              selectedTag === null
                ? 'bg-primary text-white border-primary shadow-md shadow-primary/20 scale-105'
                : 'bg-surface hover:bg-border text-text-secondary hover:text-text border-border'
            }`}
          >
            {translations.allPosts} ({posts.length})
          </button>

          {allTags.map(({ tag, count }) => {
            const isSelected = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(isSelected ? null : tag)}
                class={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer border flex items-center space-x-1.5 ${
                  isSelected
                    ? 'bg-primary text-white border-primary shadow-md shadow-primary/20 scale-105'
                    : 'bg-surface hover:bg-border text-text-secondary hover:text-text border-border'
                }`}
              >
                <span>#{tag}</span>
                <span
                  class={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-background/80 text-text-secondary'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count & Active Filter Indicator */}
      {(selectedTag || searchQuery) && (
        <div class="flex items-center justify-between text-sm text-text-secondary px-2">
          <div>
            Mostrando <span class="text-text font-semibold">{filteredPosts.length}</span>{' '}
            {filteredPosts.length === 1 ? 'artículo' : 'artículos'}
            {selectedTag && (
              <span>
                {' '}con etiqueta <span class="text-primary font-medium">#{selectedTag}</span>
              </span>
            )}
            {searchQuery && (
              <span>
                {' '}para "<span class="text-text font-medium">{searchQuery}</span>"
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => {
              setSelectedTag(null);
              setSearchQuery('');
            }}
            class="text-xs text-primary hover:underline cursor-pointer"
          >
            Limpiar filtros
          </button>
        </div>
      )}

      {/* Posts Grid */}
      {filteredPosts.length > 0 ? (
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredPosts.map((post) => {
            const postUrl = `${prefix}/blog/${post.slug}`;
            return (
              <article
                key={post.slug}
                class="group relative bg-surface border border-border rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 shadow-lg hover:shadow-2xl"
              >
                {/* Decorative top accent line */}
                <div class="h-1 w-full bg-gradient-to-r from-primary via-accent to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div class="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
                  <div class="space-y-4">
                    {/* Meta info: Date, Read Time, Featured Badge */}
                    <div class="flex flex-wrap items-center gap-3 text-xs text-text-secondary">
                      {post.featured && (
                        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-accent/15 text-accent border border-accent/30">
                          ★ {translations.featured}
                        </span>
                      )}
                      <time dateTime={post.pubDate} class="font-mono">
                        {post.formattedDate}
                      </time>
                      <span>•</span>
                      <span class="flex items-center space-x-1">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <circle cx="12" cy="12" r="10" strokeWidth="2" />
                          <polyline points="12 6 12 12 16 14" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                        <span>
                          {post.readingTimeMinutes} {translations.readTime}
                        </span>
                      </span>
                    </div>

                    {/* Post Title */}
                    <h2 class="text-xl sm:text-2xl font-bold text-text group-hover:text-primary transition-colors duration-200 leading-snug">
                      <a href={postUrl} class="focus:outline-none">
                        {post.title}
                      </a>
                    </h2>

                    {/* Excerpt */}
                    <p class="text-text-secondary text-sm sm:text-base leading-relaxed line-clamp-3">
                      {post.description}
                    </p>
                  </div>

                  {/* Tags and CTA footer */}
                  <div class="pt-4 border-t border-border/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    {/* Tags */}
                    <div class="flex flex-wrap gap-1.5">
                      {post.tags.map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            setSelectedTag(tag);
                          }}
                          class="text-xs px-2.5 py-1 rounded-md bg-background/80 hover:bg-primary/20 text-text-secondary hover:text-primary border border-border transition-colors cursor-pointer"
                        >
                          #{tag}
                        </button>
                      ))}
                    </div>

                    {/* Read More Link */}
                    <a
                      href={postUrl}
                      class="inline-flex items-center text-sm font-semibold text-primary group-hover:text-accent transition-colors duration-200 self-start sm:self-auto shrink-0"
                    >
                      <span>{translations.readArticle}</span>
                      <svg
                        class="w-4 h-4 ml-1.5 transition-transform duration-200 group-hover:translate-x-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        /* Empty State */
        <div class="text-center py-20 bg-surface/40 border border-border rounded-2xl p-8 space-y-4">
          <div class="w-16 h-16 mx-auto rounded-full bg-surface border border-border flex items-center justify-center text-text-secondary">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 class="text-xl font-bold text-text">{translations.noPosts}</h3>
          <p class="text-text-secondary text-sm max-w-md mx-auto">
            Prueba a buscar con otras palabras o selecciona una etiqueta diferente.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedTag(null);
              setSearchQuery('');
            }}
            class="mt-2 btn-primary cursor-pointer text-sm"
          >
            Ver todos los artículos
          </button>
        </div>
      )}
    </div>
  );
};

export default BlogView;
