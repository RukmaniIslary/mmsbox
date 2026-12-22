import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { prisma } from '@/lib/db/prisma';
import PostPageClient from './PostPageClient';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.post.findUnique({
    where: { slug, status: 'PUBLISHED' },
    select: { title: true, description: true, thumbnailUrl: true, slug: true },
  });

  if (!post) return { title: 'Post Not Found' };

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://mmsbox.site';
  const url = `${baseUrl}/post/${post.slug}`;
  const description = post.description || `Watch ${post.title} on MMSBox – 18+ adult media directory.`;

  return {
    title: post.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description,
      url,
      images: [{ url: post.thumbnailUrl, width: 1280, height: 720, alt: post.title }],
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description,
      images: [post.thumbnailUrl],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;

  const post = await prisma.post.findUnique({
    where: { slug, status: 'PUBLISHED' },
    include: {
      category: true,
      tags: { include: { tag: true } },
    },
  });

  if (!post) notFound();

  // Try same category first, fall back to site-wide if not enough
  let related = await prisma.post.findMany({
    where: { status: 'PUBLISHED', categoryId: post.categoryId, NOT: { id: post.id } },
    orderBy: { views: 'desc' },
    take: 8,
    include: { category: { select: { name: true, slug: true } } },
  });

  if (related.length < 4) {
    related = await prisma.post.findMany({
      where: { status: 'PUBLISHED', NOT: { id: post.id } },
      orderBy: { views: 'desc' },
      take: 8,
      include: { category: { select: { name: true, slug: true } } },
    });
  }

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://mmsbox.site';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: post.title,
    description: post.description || `Watch ${post.title} on MMSBox.`,
    thumbnailUrl: post.thumbnailUrl,
    uploadDate: post.publishedAt?.toISOString() ?? post.createdAt.toISOString(),
    contentUrl: post.externalUrl,
    url: `${baseUrl}/post/${post.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PostPageClient post={JSON.parse(JSON.stringify(post))} related={JSON.parse(JSON.stringify(related))} />
    </>
  );
}
