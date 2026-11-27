import { db } from './db';
import type { Post } from '@/types';

export interface PublicPostFilters {
  q?: string;
  kind?: string;
  sort?: string;
}

export async function getPublicPosts(
  filters: PublicPostFilters = {}
): Promise<Post[]> {
  await new Promise((r) => setTimeout(r, 600));

  let result = db.posts.filter((p) => p.status === 'approved' && !p.resolved);

  if (filters.q && filters.q.trim() !== '') {
    const keyword = filters.q.trim().toLowerCase();
    result = result.filter((p) => p.title.toLowerCase().includes(keyword));
  }

  if (filters.kind === 'Thất lạc' || filters.kind === 'Nhặt được') {
    result = result.filter((p) => p.kind === filters.kind);
  }

  const copy = [...result];
  if (filters.sort === 'date-desc') {
    copy.sort((a, b) => b.date.localeCompare(a.date));
  } else if (filters.sort === 'date-asc') {
    copy.sort((a, b) => a.date.localeCompare(b.date));
  }

  return copy;
}

export async function getPublicPostById(id: number): Promise<Post | undefined> {
  return db.posts.find(
    (p) => p.id === id && p.status === 'approved' && !p.resolved
  );
}