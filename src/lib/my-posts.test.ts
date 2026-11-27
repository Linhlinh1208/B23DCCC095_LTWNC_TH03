import { beforeEach, describe, expect, it } from 'vitest';
import { generatePosts } from '@/data/posts';
import { db } from './db';
import { listMine, resolvePost, submitPost } from './my-posts';

beforeEach(() => {
  db.posts = generatePosts(36);
  db.nextPostId = 37;
});

describe('my-posts', () => {
  it('listMine phân trang đúng cho sv01 (27 tin) và sv02 (9 tin), lọc đúng trạng thái pending', () => {
    const firstPage = listMine('sv01@ptit.edu.vn', '', 0, 8);
    expect(firstPage.total).toBe(27);
    expect(firstPage.items).toHaveLength(8);
    expect(firstPage.nextCursor).toBe(8);

    const lastPage = listMine('sv01@ptit.edu.vn', '', 24, 8);
    expect(lastPage.items).toHaveLength(3);
    expect(lastPage.nextCursor).toBeNull();

    const pendingOnly = listMine('sv01@ptit.edu.vn', 'pending', 0, 8);
    expect(pendingOnly.total).toBe(3);

    const sv02Posts = listMine('sv02@ptit.edu.vn', '', 0, 8);
    expect(sv02Posts.total).toBe(9);
  });

  it('submitPost tạo tin trạng thái pending, ghép liên hệ vào mô tả và đưa lên đầu mảng', () => {
    const created = submitPost('sv01@ptit.edu.vn', {
      title: 'Nhặt được thẻ sinh viên',
      kind: 'Nhặt được',
      category: 'Thẻ sinh viên',
      place: 'Tòa A2',
      date: '2026-11-12',
      description: 'Nhặt được ở sảnh tầng 1 tòa A2.',
      contactType: 'Zalo',
      contact: '0987654321',
    });

    expect(created.status).toBe('pending');
    expect(created.resolved).toBe(false);
    expect(created.description).toContain('\nLiên hệ: Zalo 0987654321');
    expect(db.posts[0]).toEqual(created);
  });

  it('resolvePost trả về đúng mã trạng thái not-found, forbidden, not-approved và ok', () => {
    expect(resolvePost('sv01@ptit.edu.vn', 999)).toBe('not-found');
    expect(resolvePost('sv02@ptit.edu.vn', 2)).toBe('forbidden');
    expect(resolvePost('sv02@ptit.edu.vn', 5)).toBe('not-approved');

    expect(resolvePost('sv01@ptit.edu.vn', 2)).toBe('ok');
    const updated = db.posts.find((p) => p.id === 2);
    expect(updated?.resolved).toBe(true);
  });
});