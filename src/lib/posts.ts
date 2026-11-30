import { KINDS, PLACES } from '@/data/posts';
import { db } from '@/lib/db';
import type { Kind, Place, Post } from '@/types';

export interface PostsFilter {
  q?: string;
  kind?: Kind;
  place?: Place;
  sort?: 'date-desc' | 'date-asc';
}

const isKind = (value: string): value is Kind =>
  (KINDS as readonly string[]).includes(value);

const isPlace = (value: string): value is Place =>
  (PLACES as readonly string[]).includes(value);

export const parsePostsFilter = (
  raw: Record<string, string | string[] | undefined>
): PostsFilter => {
  const filter: PostsFilter = {};

  if (typeof raw.q === 'string') {
    const trimmed = raw.q.trim();
    if (trimmed.length > 0) {
      filter.q = trimmed;
    }
  }

  if (typeof raw.kind === 'string' && isKind(raw.kind)) {
    filter.kind = raw.kind;
  }

  if (typeof raw.place === 'string' && isPlace(raw.place)) {
    filter.place = raw.place;
  }

  if (raw.sort === 'date-desc' || raw.sort === 'date-asc') {
    filter.sort = raw.sort;
  }

  return filter;
};

export const getPublicPostsImmediate = (): Post[] =>
  db.posts.filter((p) => p.status === 'approved' && !p.resolved);

export const getPublicPosts = async (
  filter?: PostsFilter
): Promise<Post[]> => {
  await new Promise((r) => setTimeout(r, 600));

  let list = getPublicPostsImmediate();

  if (filter?.q) {
    const query = filter.q.toLowerCase();
    list = list.filter((p) => p.title.toLowerCase().includes(query));
  }

  if (filter?.kind) {
    list = list.filter((p) => p.kind === filter.kind);
  }

  if (filter?.place) {
    list = list.filter((p) => p.place === filter.place);
  }

  if (filter?.sort === 'date-desc') {
    return [...list].sort((a, b) => b.date.localeCompare(a.date));
  }

  if (filter?.sort === 'date-asc') {
    return [...list].sort((a, b) => a.date.localeCompare(b.date));
  }

  return [...list];
};

export const getPublicPostById = async (
  id: number
): Promise<Post | undefined> => {
  if (!Number.isInteger(id) || id <= 0) {
    return undefined;
  }
  return getPublicPostsImmediate().find((p) => p.id === id);
};

export const formatTimeHHMMSS = (date: Date = new Date()): string =>
  date.toLocaleTimeString('vi-VN', {
    hour12: false,
    hourCycle: 'h23',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZone: 'Asia/Ho_Chi_Minh',
  });
