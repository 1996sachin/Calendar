import axios from 'axios';
import { getCache, setCache } from './cache.js';
import { withRetry } from './retry.js';
import { news as fallbackNews } from './sampleData.js';

export async function getNews(category = '') {
  const cacheKey = `news:${category || 'all'}`;
  const cached = getCache(cacheKey);
  if (cached) return cached;

  if (process.env.NEWS_API_KEY) {
    try {
      // Map 'politics' to 'general' as NewsAPI doesn't have a 'politics' category
      const apiCategory = category === 'politics' ? 'general' : category;
      
      const response = await withRetry(() => axios.get('https://newsapi.org/v2/top-headlines', {
        timeout: 5000,
        params: {
          apiKey: process.env.NEWS_API_KEY,
          country: 'np',
          category: apiCategory || undefined
        }
      }));

      if (response.data && response.data.articles) {
        const normalized = response.data.articles.map((article, index) => ({
          id: `live-${index}`,
          category: category || 'general',
          title: article.title,
          summary: article.description,
          content: article.content,
          source: article.source?.name || 'External',
          url: article.url,
          published_at: article.publishedAt
        }));

        // If no articles for Nepal headlines, try searching
        if (normalized.length === 0) {
           return fetchGlobalNepalNews(cacheKey, category);
        }

        return setCache(cacheKey, normalized, 30 * 60 * 1000);
      }
    } catch (error) {
      console.error('Error fetching news:', error.message);
    }
  }

  // Fallback
  const filteredFallback = category 
    ? fallbackNews.filter(item => item.category === category)
    : fallbackNews;
  
  return setCache(cacheKey, filteredFallback, 15 * 60 * 1000);
}

async function fetchGlobalNepalNews(cacheKey, category) {
  try {
    const query = category ? `Nepal ${category}` : 'Nepal';
    const response = await withRetry(() => axios.get('https://newsapi.org/v2/everything', {
      timeout: 5000,
      params: {
        apiKey: process.env.NEWS_API_KEY,
        q: query,
        sortBy: 'publishedAt',
        pageSize: 15
      }
    }));

    if (response.data && response.data.articles) {
      const normalized = response.data.articles.map((article, index) => ({
        id: `search-${index}`,
        category: category || 'general',
        title: article.title,
        summary: article.description,
        content: article.content,
        source: article.source?.name || 'External',
        url: article.url,
        published_at: article.publishedAt
      }));
      return setCache(cacheKey, normalized, 30 * 60 * 1000);
    }
  } catch (error) {
    console.error('Error searching news:', error.message);
  }
  return fallbackNews;
}
