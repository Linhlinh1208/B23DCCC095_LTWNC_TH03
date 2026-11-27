import { db } from './db';
import type { PostInput } from './post-validate';
import type { Category, Kind, Place, Post, PostStatus } from '@/types';

export function parseStatus(v: string | undefined): PostStatus | '' {
  if (v === 'pending' || v === 'approved' || v === 'hidden') {
    return v;
  }
  return '';
}

export function listMine(
  email: string,
  status: string = '',
  cursor: number = 0,
  size: number = 8
): { items: Post[]; nextCursor: number | null; total: number } {
  const validStatus = parseStatus(status);
  const filtered = db.posts.filter((p) => {
    if (p.authorEmail !== email) return false;
    if (validStatus && p.status !== validStatus) return false;
    return true;
  });

  const total = filtered.length;
  const items = filtered.slice(cursor, cursor + size);
  const nextCursor = cursor + size < total ? cursor + size : null;

  return { items, nextCursor, total };
}

export function submitPost(email: string, input: PostInput): Post {
  const newPost: Post = {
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
  };

  db.posts.unshift(newPost);
  return newPost;
}

export function resolvePost(
  email: string,
  id: number
): 'not-found' | 'forbidden' | 'not-approved' | 'ok' {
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