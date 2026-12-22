import type { Metadata } from 'next';
import { prisma } from '@/lib/db/prisma';
import PostGrid from '@/components/posts/PostGrid';
import { Suspense } from 'react';
import Pagination from '@/components/ui/Pagination';

const PAGE_SIZE = 24;
export const metadata: Metadata = {
  title: 'Latest Posts – MMSBox',
  description: 'Freshly added MMS content, updated daily. Browse the newest posts on MMSBox.',
  alternates: { canonical: `${process.env.NEXT_PUBLIC_APP_URL || 'https://mmsbox.site'}/latest` },
  openGraph: { title: 'Latest Posts – MMSBox', description: 'Freshly added MMS content, updated daily. Browse the newest posts on MMSBox.' },
  twitter: { card: 'summary', title: 'Latest Posts – MMSBox', description: 'Freshly added MMS content, updated daily. Browse the newest posts on MMSBox.' },
};

interface Props { searchParams: Promise<{ page?: string; featured?: string }>; }

export default async function LatestPage({ searchParams }: Props) {
  const { page: p, featured: f } = await searchParams;
  const page = Math.max(1, parseInt(p || '1'));
  const featured = f === 'true';
  const where = { status: 'PUBLISHED' as const, showOnHome: true, ...(featured ? { isFeatured: true } : {}) };

  const [posts, total] = await Promise.all([
    prisma.post.findMany({ where, orderBy: { publishedAt: 'desc' }, skip: (page - 1) * PAGE_SIZE, take: PAGE_SIZE, include: { category: { select: { name: true, slug: true } } } }),
    prisma.post.count({ where }),
  ]);
  const totalPages = Math.ceil(total / PAGE_SIZE);

  return (
    <div style={{ background: '#f7f7f7', minHeight: '100vh' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 20px' }}>
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 28, fontWeight: 800, color: '#111', marginBottom: 4 }}>{featured ? 'Featured Posts' : 'Latest Posts'}</h1>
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
