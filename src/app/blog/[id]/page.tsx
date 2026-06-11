import React from 'react';
import { blogPosts } from '@/data/blog';
import { notFound } from 'next/navigation';
import BlogPostClient from './BlogPostClient';

interface Props {
  params: { id: string };
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    id: post.id,
  }));
}

export async function generateMetadata({ params }: Props) {
  const resolvedParams = await params;
  const post = blogPosts.find((p) => p.id === resolvedParams.id);
  if (!post) return { title: 'Artículo no encontrado' };
  
  return {
    title: `${post.title} | Blog VERON`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const resolvedParams = await params;
  const post = blogPosts.find((p) => p.id === resolvedParams.id);
  
  if (!post) {
    notFound();
  }

  return <BlogPostClient post={post} />;
}
