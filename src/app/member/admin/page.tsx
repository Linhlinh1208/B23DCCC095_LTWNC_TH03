import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import { can } from '@/lib/permissions';
import { db } from '@/lib/db';
import { formatDate } from '@/lib/format';
import { moderatePost } from './actions';

export const metadata: Metadata = {
  title: 'Kiểm duyệt tin đăng',
  robots: { index: false },
};

export default async function AdminPage() {
  const session = await auth();
  if (!can(session?.user?.role, 'post:moderate')) {
    redirect('/forbidden');
  }

  const pendingPosts = db.posts.filter((p) => p.status === 'pending');
  const approvedCount = db.posts.filter((p) => p.status === 'approved').length;
  const hiddenCount = db.posts.filter((p) => p.status === 'hidden').length;

  return (
    <div>
      <h1>Kiểm duyệt tin đăng</h1>
      <p>
        Chờ duyệt: {pendingPosts.length} | Đang hiển thị: {approvedCount} | Đã ẩn:{' '}
        {hiddenCount}
      </p>

      {pendingPosts.length === 0 ? (
        <p>Không có tin nào đang chờ duyệt.</p>
      ) : (
        <table
          border={1}
          cellPadding={8}
          style={{ borderCollapse: 'collapse', width: '100%' }}
        >
          <thead>
            <tr>
              <th>Tiêu đề</th>
              <th>Ngày</th>
              <th>Người đăng</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {pendingPosts.map((post) => (
              <tr key={post.id}>
                <td>{post.title}</td>
                <td>{formatDate(post.date)}</td>
                <td>{post.authorEmail}</td>
                <td style={{ display: 'flex', gap: '8px' }}>
                  <form action={moderatePost.bind(null, post.id, 'approved')}>
                    <button type="submit">Duyệt</button>
                  </form>
                  <form action={moderatePost.bind(null, post.id, 'hidden')}>
                    <button type="submit">Ẩn</button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}