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

const PAGE_SIZE = 6;

export const BlogView: React.FC<BlogViewProps> = ({
  lang,
  posts,
  allTags,
  translations,
}) => {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState<number>(1);

  const prefix = lang === 'es' ? '' : '/en';
  const isEs = lang === 'es';

  const handleTagChange = (tag: string | null) => {
    setSelectedTag(tag);
    setCurrentPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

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

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedPosts = filteredPosts.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  return (
    <div class="space-y-5">
      {/* Search & Tag Filter Controls */}
      <div class="bg-surface/60 border border-border rounded-xl p-3.5 sm:p-4 backdrop-blur-sm shadow-lg space-y-3">
        {/* Search Bar */}
        <div class="relative max-w-2xl mx-auto">
          <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-secondary">
            <svg
              class="w-4 h-4"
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
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder={translations.searchPlaceholder}
            class="w-full pl-10 pr-9 py-2 bg-background border border-border rounded-lg text-text placeholder-text-secondary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => handleSearchChange('')}
              class="absolute inset-y-0 right-0 pr-3 flex items-center text-text-secondary hover:text-text cursor-pointer"
              aria-label="Clear search"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        {/* Tag Pills */}
        <div class="flex flex-wrap items-center justify-center gap-1.5">
          <button
            type="button"
            onClick={() => handleTagChange(null)}
            class={`px-2.5 py-1 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer border ${
              selectedTag === null
                ? 'bg-primary text-white border-primary shadow-sm shadow-primary/20'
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
                onClick={() => handleTagChange(isSelected ? null : tag)}
                class={`px-2.5 py-1 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer border flex items-center space-x-1.5 ${
                  isSelected
                    ? 'bg-primary text-white border-primary shadow-sm shadow-primary/20'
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
        <div class="flex items-center justify-between text-xs sm:text-sm text-text-secondary px-2">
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
              handleTagChange(null);
              handleSearchChange('');
            }}
            class="text-xs text-primary hover:underline cursor-pointer"
          >
            Limpiar filtros
          </button>
        </div>
      )}

      {/* Posts Grid */}
      {paginatedPosts.length > 0 ? (
        <>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {paginatedPosts.map((post) => {
              const postUrl = `${prefix}/blog/${post.slug}`;
              return (
                <article
                  key={post.slug}
                  class="group relative bg-surface border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 shadow-md hover:shadow-xl"
                >
                  {/* Decorative top accent line */}
                  <div class="h-0.5 w-full bg-gradient-to-r from-primary via-accent to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div class="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div class="space-y-2">
                      {/* Meta info: Date, Read Time, Featured Badge */}
                      <div class="flex flex-wrap items-center gap-2 text-[11px] text-text-secondary">
                        {post.featured && (
                          <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-accent/15 text-accent border border-accent/30">
                            ★ {translations.featured}
                          </span>
                        )}
                        <time dateTime={post.pubDate} class="font-mono">
                          {post.formattedDate}
                        </time>
                        <span>•</span>
                        <span class="flex items-center space-x-1">
                          <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <circle cx="12" cy="12" r="10" strokeWidth="2" />
                            <polyline points="12 6 12 12 16 14" strokeWidth="2" strokeLinecap="round" />
                          </svg>
                          <span>
                            {post.readingTimeMinutes} {translations.readTime}
                          </span>
                        </span>
                      </div>

                      {/* Post Title */}
                      <h2 class="text-base sm:text-lg font-bold text-text group-hover:text-primary transition-colors duration-200 leading-snug line-clamp-2">
                        <a href={postUrl} class="focus:outline-none">
                          {post.title}
                        </a>
                      </h2>

                      {/* Excerpt */}
                      <p class="text-text-secondary text-xs sm:text-sm leading-snug line-clamp-2">
                        {post.description}
                      </p>
                    </div>

                    {/* Tags and CTA footer */}
                    <div class="pt-2.5 border-t border-border/60 flex items-center justify-between gap-2">
                      {/* Tags */}
                      <div class="flex items-center gap-1 overflow-hidden">
                        {post.tags.slice(0, 2).map((tag) => (
                          <button
                            key={tag}
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              handleTagChange(tag);
                            }}
                            class="text-[11px] px-2 py-0.5 rounded bg-background/80 hover:bg-primary/20 text-text-secondary hover:text-primary border border-border transition-colors cursor-pointer whitespace-nowrap truncate"
                          >
                            #{tag}
                          </button>
                        ))}
                        {post.tags.length > 2 && (
                          <span class="text-[11px] px-1.5 py-0.5 rounded bg-background/60 text-text-secondary border border-border whitespace-nowrap shrink-0">
                            +{post.tags.length - 2}
                          </span>
                        )}
                      </div>

                      {/* Read More Link */}
                      <a
                        href={postUrl}
                        class="inline-flex items-center text-xs font-semibold text-primary group-hover:text-accent transition-colors duration-200 shrink-0"
                      >
                        <span>{translations.readArticle}</span>
                        <svg
                          class="w-3.5 h-3.5 ml-1 transition-transform duration-200 group-hover:translate-x-1"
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

          {totalPages > 1 && (
            <div class="flex items-center justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={safePage === 1}
                class="px-3 py-1 rounded-md text-xs font-medium bg-surface border border-border text-text hover:border-primary disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                {isEs ? 'Anterior' : 'Previous'}
              </button>

              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  aria-current={safePage === page ? 'page' : undefined}
                  class={`w-7 h-7 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    safePage === page
                      ? 'bg-primary text-white'
                      : 'bg-surface border border-border text-text-secondary hover:text-text hover:border-primary'
                  }`}
                >
                  {page}
                </button>
              ))}

              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={safePage === totalPages}
                class="px-3 py-1 rounded-md text-xs font-medium bg-surface border border-border text-text hover:border-primary disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                {isEs ? 'Siguiente' : 'Next'}
              </button>
            </div>
          )}
        </>
      ) : (
        /* Empty State */
        <div class="text-center py-16 bg-surface/40 border border-border rounded-xl p-6 space-y-3">
          <div class="w-12 h-12 mx-auto rounded-full bg-surface border border-border flex items-center justify-center text-text-secondary">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 class="text-lg font-bold text-text">{translations.noPosts}</h3>
          <p class="text-text-secondary text-sm max-w-md mx-auto">
            Prueba a buscar con otras palabras o selecciona una etiqueta diferente.
          </p>
          <button
            type="button"
            onClick={() => {
              handleTagChange(null);
              handleSearchChange('');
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
