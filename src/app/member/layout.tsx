export default function MemberLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <p style={{ background: '#f0f4f8', padding: '8px 12px', fontWeight: 'bold' }}>
        Khu vực thành viên
      </p>
      {children}
    </div>
  );
}