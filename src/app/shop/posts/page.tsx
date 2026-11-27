import Link from 'next/link';
import { getPublicPosts } from '@/lib/posts';
import { formatDate } from '@/lib/format';

interface PostsPageProps {
  searchParams: Promise<{ q?: string; kind?: string; sort?: string }>;
}

export default async function PostsPage({ searchParams }: PostsPageProps) {
  const { q = '', kind = '', sort = '' } = await searchParams;
  const posts = await getPublicPosts({ q, kind, sort });
  const renderTime = new Date().toLocaleTimeString('vi-VN', { hour12: false });

  return (
    <div>
      <h1>Danh sách tin đăng</h1>

      <form method="GET" action="/posts" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '16px' }}>
        <div>
          <label htmlFor="q">Tìm kiếm: </label>
          <input id="q" name="q" type="text" defaultValue={q} placeholder="Nhập từ khóa..." />
        </div>

        <div>
          <label htmlFor="kind">Loại tin: </label>
          <select id="kind" name="kind" defaultValue={kind}>
            <option value="">Tất cả</option>
            <option value="Thất lạc">Thất lạc</option>
            <option value="Nhặt được">Nhặt được</option>
          </select>
        </div>

        <div>
          <label htmlFor="sort">Sắp xếp: </label>
          <select id="sort" name="sort" defaultValue={sort}>
            <option value="">Mặc định</option>
            <option value="date-desc">Mới nhất</option>
            <option value="date-asc">Cũ nhất</option>
          </select>
        </div>

        <button type="submit">Lọc</button>
      </form>

      <p>Có {posts.length} tin đang hiển thị</p>
      <p>Render lúc: {renderTime}</p>

      {posts.length === 0 ? (
        <p>Không có tin nào phù hợp</p>
      ) : (
        <table border={1} cellPadding={8} style={{ borderCollapse: 'collapse', width: '100%' }}>
          <thead>
            <tr>
              <th>Tiêu đề</th>
              <th>Loại tin</th>
              <th>Địa điểm</th>
              <th>Ngày</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.id}>
                <td>
                  <Link href={`/posts/${post.id}`}>{post.title}</Link>
                </td>
                <td>{post.kind}</td>
                <td>{post.place}</td>
                <td>{formatDate(post.date)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}