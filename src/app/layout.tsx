import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: {
    default: 'PTIT Found',
    template: '%s | PTIT Found',
  },
  description: 'Tìm đồ thất lạc trong trường PTIT',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body style={{ fontFamily: 'Arial, sans-serif', margin: '0 auto', maxWidth: 960, padding: '16px' }}>
        <header style={{ borderBottom: '1px solid #ccc', paddingBottom: '12px', marginBottom: '20px', display: 'flex', gap: '16px' }}>
          <Link href="/">Trang chủ</Link>
          <Link href="/posts">Tin đăng</Link>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}