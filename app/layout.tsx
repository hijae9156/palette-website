import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '팀 팔레트 | PALETTE',
  description: '보컬부터 작곡, 일러스트, 영상까지 — 각자의 파트를 모아 하나의 커버 무대를 만듭니다.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
