import { db } from '@/lib/db';
import type { PostInput } from '@/lib/post-validate';
import type { Category, Kind, Place, Post, PostStatus } from '@/types';

const VALID_STATUSES: readonly PostStatus[] = ['pending', 'approved', 'hidden'];

export function parseStatus(
  v: string | string[] | undefined
): PostStatus | undefined {
  if (typeof v !== 'string') {
    return undefined;
  }
  return (VALID_STATUSES as readonly string[]).includes(v)
    ? (v as PostStatus)
    : undefined;
}

export function listMine(
  email: string,
  status?: PostStatus,
  cursor = 0,
  size = 8
): { items: Post[]; nextCursor: number | null; total: number } {
  const filtered = db.posts.filter(
    (p) =>
      p.authorEmail === email &&
      (status === undefined || p.status === status)
  );
  const total = filtered.length;
  const items = filtered.slice(cursor, cursor + size);
  const nextCursor = cursor + items.length < total ? cursor + items.length : null;

  return { items, nextCursor, total };
}

export function submitPost(
  email: string,
  input: PostInput,
  imageUrl?: string
): Post {
  const post: Post = {
    id: db.nextPostId++,
    title: input.title.trim(),
    kind: input.kind as Kind,
    category: input.category as Category,
    place: input.place as Place,
    date: input.date,
    description: `${input.description.trim()}\nLiên hệ: ${input.contactType} ${input.contact.trim()}`,
    authorEmail: email,
    status: 'pending',
    resolved: false,
    ...(imageUrl ? { imageUrl } : {}),
  };

  db.posts.unshift(post);
  return post;
}

export type ResolveResult = 'not-found' | 'forbidden' | 'not-approved' | 'ok';

export function resolvePost(email: string, id: number): ResolveResult {
  const post = db.posts.find((p) => p.id === id);
  if (!post) {
    return 'not-found';
  }
  if (post.authorEmail !== email) {
    return 'forbidden';
  }
  if (post.status !== 'approved') {
    return 'not-approved';
  }
  post.resolved = true;
  return 'ok';
}
