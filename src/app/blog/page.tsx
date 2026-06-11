import React from 'react';
import { blogPosts } from '@/data/blog';
import BlogListClient from './BlogListClient';

export const metadata = {
  title: 'Blog | VERON Bicicletas Eléctricas',
  description: 'Noticias, rutas y consejos sobre movilidad urbana y bicicletas eléctricas de montaña.',
};

interface Props {
  searchParams: { page?: string };
}

export default async function BlogPage({ searchParams }: Props) {
  const resolvedParams = await searchParams;
  const currentPage = parseInt(resolvedParams.page || '1');
  const maxPerPage = 6;
  const totalPages = Math.ceil(blogPosts.length / maxPerPage);
  
  const startIndex = (currentPage - 1) * maxPerPage;
  const paginatedPosts = blogPosts.slice(startIndex, startIndex + maxPerPage);

  return (
    <BlogListClient 
      paginatedPosts={paginatedPosts} 
      currentPage={currentPage} 
      totalPages={totalPages} 
    />
  );
}
