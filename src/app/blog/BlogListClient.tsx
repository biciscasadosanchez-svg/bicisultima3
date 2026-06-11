'use client';

import React from 'react';
import Link from 'next/link';
import { BlogPost } from '@/data/blog';
import Translate from '@/components/Translate';
import { useLanguage } from '@/context/LanguageContext';

interface Props {
  paginatedPosts: BlogPost[];
  currentPage: number;
  totalPages: number;
}

export default function BlogListClient({ paginatedPosts, currentPage, totalPages }: Props) {
  const { language } = useLanguage();

  return (
    <div className="container" style={{ paddingBottom: '8rem' }}>
      <header className="page-header" style={{ marginTop: '8rem', paddingTop: '2rem' }}>
        <h1 className="text-gradient"><Translate tKey="blog.title" /></h1>
        <p><Translate tKey="blog.subtitle" /></p>
      </header>
      
      <div className="blog-grid">
        {paginatedPosts.map((post) => {
          const title = language === 'en' && post.en ? post.en.title : post.title;
          const excerpt = language === 'en' && post.en ? post.en.excerpt : post.excerpt;
          const date = language === 'en' && post.en ? post.en.date : post.date;
          const category = language === 'en' && post.en ? post.en.category : post.category;
          
          return (
            <article key={post.id} className="blog-card" style={{ display: 'flex', flexDirection: 'column' }}>
              <Link href={`/blog/${post.id}`} style={{ position: 'relative', display: 'block' }}>
                <img src={post.image} alt={title} className="blog-img" />
                <span style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'var(--primary)', color: 'white', padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.75rem', fontWeight: 'bold' }}>
                  {category}
                </span>
              </Link>
              <div className="blog-content" style={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                <span className="blog-date">{date}</span>
                <Link href={`/blog/${post.id}`}>
                  <h2 className="blog-title" style={{ fontSize: '1.25rem' }}>{title}</h2>
                </Link>
                <p className="blog-excerpt" style={{ flexGrow: 1 }}>{excerpt}</p>
                <Link href={`/blog/${post.id}`} className="btn btn-secondary" style={{ width: '100%', textAlign: 'center' }}>
                  <Translate tKey="ui.readArticle" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      {totalPages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', marginTop: '4rem' }}>
          {currentPage > 1 ? (
            <Link href={`/blog?page=${currentPage - 1}`} className="btn btn-secondary">
              {language === 'en' ? '← Previous' : '← Anterior'}
            </Link>
          ) : (
            <div style={{ width: '100px' }}></div>
          )}
          
          <span style={{ color: 'var(--text-muted)' }}>
            {language === 'en' ? `Page ${currentPage} of ${totalPages}` : `Página ${currentPage} de ${totalPages}`}
          </span>
          
          {currentPage < totalPages ? (
            <Link href={`/blog?page=${currentPage + 1}`} className="btn btn-secondary">
              {language === 'en' ? 'Next →' : 'Siguiente →'}
            </Link>
          ) : (
            <div style={{ width: '100px' }}></div>
          )}
        </div>
      )}
    </div>
  );
}
