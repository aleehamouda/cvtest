import { Suspense } from 'react';
import { Metadata } from 'next';
import { getArticles } from '@/services/articleService';
import { ArticlesContainer } from '@/components/articles/ArticlesContainer';
import { ArticlesSkeleton } from '@/components/articles/ArticlesSkeleton';

export const metadata: Metadata = {
  title: 'Articles',
  description: 'Articles on AI, DevOps, backend/frontend, cybersecurity, blockchain, and more.',
};

export default async function ArticlesPage() {
  const articles = await getArticles();

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          Articles
        </h1>
        <Suspense fallback={<ArticlesSkeleton />}>
          <ArticlesContainer articles={articles} />
        </Suspense>
      </div>
    </main>
  );
}
