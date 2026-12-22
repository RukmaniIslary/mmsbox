import type { Metadata } from 'next';
import { prisma } from '@/lib/db/prisma';
import PostGrid from '@/components/posts/PostGrid';
import { Suspense } from 'react';
import Pagination from '@/components/ui/Pagination';

const PAGE_SIZE = 24;
export const metadata: Metadata = {
  title: 'Trending – MMSBox',
  description: 'The most-clicked viral MMS content right now. Updated continuously.',
  alternates: { canonical: `${process.env.NEXT_PUBLIC_APP_URL || 'https://mmsbox.site'}/trending` },
  openGraph: { title: 'Trending – MMSBox', description: 'The most-clicked viral MMS content right now. Updated continuously.' },
  twitter: { card: 'summary', title: 'Trending – MMSBox', description: 'The most-clicked viral MMS content right now. Updated continuously.' },
};

interface Props { searchParams: Promise<{ page?: string }>; }

export default async function TrendingPage({ searchParams }: Props) {
  const { page: p } = await searchParams;
  const page = Math.max(1, parseInt(p || '1'));

  const [posts, total] = await Promise.all([
    prisma.post.findMany({ where: { status: 'PUBLISHED' }, orderBy: [{ clicks: 'desc' }, { views: 'desc' }], skip: (page - 1) * PAGE_SIZE, take: PAGE_SIZE, include: { category: { select: { name: true, slug: true } } } }),
    prisma.post.count({ where: { status: 'PUBLISHED' } }),
  ]);
  const totalPages = Math.ceil(total / PAGE_SIZE);

  return (
    <div style={{ background: '#f7f7f7', minHeight: '100vh' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 20px' }}>
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 28, fontWeight: 800, color: '#111', marginBottom: 4 }}>Trending Now</h1>
          <p style={{ fontSize: 14, color: '#999' }}>{total.toLocaleString()} posts</p>
        </div>
        <PostGrid posts={JSON.parse(JSON.stringify(posts))} columns={4} />
        <Suspense fallback={null}>
          <Pagination currentPage={page} totalPages={totalPages} />
        </Suspense>
      </div>
    </div>
  );
}
