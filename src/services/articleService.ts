import type { Article } from '../types';
import { articlesFixture } from '../data/articles';

const SIMULATED_LATENCY_MS = 250;

export async function getArticles(): Promise<Article[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(articlesFixture), SIMULATED_LATENCY_MS);
  });
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  return new Promise((resolve) => {
    const article = articlesFixture.find((a) => a.slug === slug) ?? null;
    setTimeout(() => resolve(article), SIMULATED_LATENCY_MS);
  });
}
