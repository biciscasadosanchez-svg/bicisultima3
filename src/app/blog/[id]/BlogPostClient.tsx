'use client';

import React from 'react';
import Link from 'next/link';
import { BlogPost } from '@/data/blog';
import Translate from '@/components/Translate';
import { useLanguage } from '@/context/LanguageContext';

export default function BlogPostClient({ post }: { post: BlogPost }) {
  const { language } = useLanguage();

  const title = language === 'en' && post.en ? post.en.title : post.title;
  const content = language === 'en' && post.en ? post.en.content : post.content;
  const date = language === 'en' && post.en ? post.en.date : post.date;
  const category = language === 'en' && post.en ? post.en.category : post.category;

  const formattedContent = content.split('\n\n').map((paragraph, idx) => {
    if (paragraph.startsWith('### ')) {
      return <h3 key={idx} style={{ marginTop: '2rem', marginBottom: '1rem', color: 'var(--primary)' }}>{paragraph.replace('### ', '')}</h3>;
    }
    return <p key={idx} style={{ marginBottom: '1.5rem', lineHeight: '1.8', fontSize: '1.125rem', color: 'var(--text-muted)' }}>{paragraph}</p>;
  });

  return (
    <div className="container" style={{ padding: '4rem 2rem 8rem', maxWidth: '800px' }}>
      <Link href="/blog" style={{ display: 'inline-block', marginBottom: '2rem', color: 'var(--text-muted)' }}>
        <Translate tKey="ui.backToBlog" />
      </Link>
      
      <article>
        <span style={{ color: 'var(--primary)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>
          {category}
        </span>
        <h1 className="text-gradient" style={{ fontSize: '3rem', marginTop: '1rem', marginBottom: '1rem', lineHeight: '1.2' }}>
          {title}
        </h1>
        <div style={{ color: 'var(--text-muted)', marginBottom: '3rem' }}>
          <Translate tKey="blog.publishedOn" /> {date}
        </div>
        
        <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', marginBottom: '4rem' }}>
          <img src={post.image} alt={title} style={{ width: '100%', height: 'auto', display: 'block' }} />
        </div>
        
        <div className="blog-body">
          {formattedContent}
        </div>
      </article>
    </div>
  );
}
