import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPublicPostById, getPublicPosts } from '@/lib/posts';
import { formatDate } from '@/lib/format';

export const revalidate = 30;

interface PostDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const posts = await getPublicPosts();
  return posts.slice(0, 10).map((post) => ({
    id: String(post.id),
  }));
}

export async function generateMetadata({
  params,
}: PostDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const post = await getPublicPostById(Number(id));

  if (!post) {
    return {
      title: 'Không tìm thấy tin đăng',
    };
  }

  const pageTitle = `${post.title} – ${post.place}`;

  return {
    title: pageTitle,
    description: post.description,
    openGraph: {
      title: pageTitle,
      description: post.description,
    },
  };
}

export default async function PostDetailPage({ params }: PostDetailPageProps) {
  const { id } = await params;
  const post = await getPublicPostById(Number(id));

  if (!post) {
    notFound();
  }

  const updatedTime = new Date().toLocaleTimeString('vi-VN', { hour12: false });

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Trang chủ',
        item: 'http://localhost:3000',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Tin đăng',
        item: 'http://localhost:3000/posts',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: `http://localhost:3000/posts/${post.id}`,
      },
    ],
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1>{post.title}</h1>
      <ul>
        <li>Loại tin: {post.kind}</li>
        <li>Danh mục: {post.category}</li>
        <li>Địa điểm: {post.place}</li>
        <li>Ngày: {formatDate(post.date)}</li>
        <li>Người đăng: {post.authorEmail}</li>
      </ul>
      <p style={{ whiteSpace: 'pre-line' }}>{post.description}</p>
      <p>Cập nhật lúc: {updatedTime}</p>
    </article>
  );
}