'use client';

import { useMemo, useState } from 'react';
import { Article } from '@/types';
import { ArticleCard } from './ArticleCard';

interface ArticlesContainerProps {
  articles: Article[];
}

export function ArticlesContainer({ articles }: ArticlesContainerProps) {
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const tags = useMemo(() => {
    const allTags = articles.flatMap((article) => article.tags);
    return Array.from(new Set(allTags)).sort((a, b) => a.localeCompare(b));
  }, [articles]);

  const filteredArticles = useMemo(() => {
    if (!activeTag) return articles;
    return articles.filter((article) => article.tags.includes(activeTag));
  }, [articles, activeTag]);

  const sortedArticles = useMemo(() => {
    return [...filteredArticles].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }, [filteredArticles]);

  const toggleTag = (tag: string) => {
    setActiveTag((current) => (current === tag ? null : tag));
  };

  const clearFilter = () => {
    setActiveTag(null);
  };

  const isAllActive = activeTag === null;

  return (
    <div>
      <div className="mb-8">
        <div className="flex flex-wrap gap-2 items-center">
          <button
            type="button"
            onClick={clearFilter}
            aria-pressed={isAllActive}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
              isAllActive
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            All
          </button>
          {tags.map((tag) => {
            const isActive = activeTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => toggleTag(tag)}
                aria-pressed={isActive}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>

      {sortedArticles.length === 0 ? (
        <p className="text-center text-gray-600 dark:text-gray-400 py-12">
          No articles found
        </p>
      ) : (
        <div className="space-y-6">
          {sortedArticles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      )}
    </div>
  );
}
