import { Article } from '@/types';

interface ArticleCardProps {
  article: Article;
}

export function ArticleCard({ article }: ArticleCardProps) {
  const formattedDate = new Date(article.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <article className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 transition-shadow hover:shadow-md">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
        {article.title}
      </h2>
      <p className="text-gray-600 dark:text-gray-300 mb-4">
        {article.excerpt}
      </p>
      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
        <time dateTime={article.date}>{formattedDate}</time>
        <span aria-label={`Reading time: ${article.readingTime}`}>
          {article.readingTime}
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        {article.tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-xs"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
