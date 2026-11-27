import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import { listMine, parseStatus } from '@/lib/my-posts';
import { formatDate } from '@/lib/format';
import { PostForm } from '@/components/PostForm';
import { createPostAction, resolvePostAction } from './actions';
import type { Post } from '@/types';

export const metadata: Metadata = {
  title: 'Tin đăng của tôi',
  robots: { index: false },
};

interface MyPostsPageProps {
  searchParams: Promise<{ status?: string; limit?: string }>;
}

function getStatusLabel(post: Post): string {
  if (post.resolved) {
    return 'Đã nhận lại';
  }
  switch (post.status) {
    case 'pending':
      return 'Chờ duyệt';
    case 'approved':
      return 'Đang hiển thị';
    case 'hidden':
      return 'Đã ẩn';
  }
}

export default async function MyPostsPage({ searchParams }: MyPostsPageProps) {
  const session = await auth();
  if (!session?.user?.email) {
    redirect('/login?callbackUrl=%2Fmy-posts');
  }

  const { status: rawStatus, limit: rawLimit } = await searchParams;
  const status = parseStatus(rawStatus);
  const parsedLimit = Number(rawLimit);
  const limit = Number.isFinite(parsedLimit) && parsedLimit > 0 ? parsedLimit : 8;

  const { items, nextCursor, total } = listMine(
    session.user.email,
    status,
    0,
    limit
  );

  return (
    <div>
      <h1>Tin đăng của tôi</h1>

      <PostForm action={createPostAction} />

      <form
        method="GET"
        action="/my-posts"
        style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '12px' }}
      >
        <label htmlFor="status">Trạng thái: </label>
        <select id="status" name="status" defaultValue={status}>
          <option value="">Tất cả</option>
          <option value="pending">Chờ duyệt</option>
          <option value="approved">Đang hiển thị</option>
          <option value="hidden">Đã ẩn</option>
        </select>
        <button type="submit">Lọc</button>
      </form>

      <p>
        Hiển thị {items.length} / {total} tin
      </p>

      {items.length === 0 ? (
        <p>Chưa có tin đăng nào.</p>
      ) : (
        <table
          border={1}
          cellPadding={8}
          style={{ borderCollapse: 'collapse', width: '100%', marginBottom: '16px' }}
        >
          <thead>
            <tr>
              <th>Tiêu đề</th>
              <th>Ngày</th>
              <th>Trạng thái</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {items.map((post) => (
              <tr key={post.id}>
                <td>{post.title}</td>
                <td>{formatDate(post.date)}</td>
                <td>{getStatusLabel(post)}</td>
                <td>
                  {post.status === 'approved' && !post.resolved && (
                    <form action={resolvePostAction.bind(null, post.id)}>
                      <button type="submit">Đánh dấu đã nhận lại</button>
                    </form>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {nextCursor !== null ? (
        <Link
          href={`/my-posts?${status ? `status=${status}&` : ''}limit=${limit + 8}`}
        >
          Xem thêm
        </Link>
      ) : (
        total > 0 && <p>Đã hiển thị hết tin</p>
      )}
    </div>
  );
}