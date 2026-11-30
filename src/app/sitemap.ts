import type { MetadataRoute } from 'next';
import { getPublicPostsImmediate } from '@/lib/posts';

const BASE_URL = 'http://localhost:3000';

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPublicPostsImmediate();

  return [
    {
      url: `${BASE_URL}/`,
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${BASE_URL}/posts`,
      changeFrequency: 'hourly',
      priority: 0.9,
    },
    ...posts.map((post) => ({
      url: `${BASE_URL}/posts/${post.id}`,
      lastModified: new Date(post.date),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
  ];
}
