import React from 'react';
import Link from 'next/link';

interface Props {
  params: { slug: string };
}

export default async function LegalPage({ params }: Props) {
  const resolvedParams = await params;
  const title = resolvedParams.slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

  return (
    <div className="container" style={{ padding: '8rem 2rem', minHeight: '60vh', textAlign: 'center' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '2rem' }}>Política de {title}</h1>
      <div style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '800px', margin: '0 auto 3rem auto', textAlign: 'left', lineHeight: '1.8' }}>
        <p style={{ marginBottom: '1rem' }}>
          Este documento de <strong>{title}</strong> se encuentra actualmente en revisión por nuestro equipo legal 
          para adaptarse a la última normativa europea de protección de datos y comercio electrónico.
        </p>
        <p>
          En VERON nos tomamos muy en serio la seguridad y transparencia de tus datos. Si tienes alguna duda legal 
          sobre tus compras, no dudes en ponerte en contacto con nosotros directamente.
        </p>
      </div>
      <Link href="/" className="btn btn-primary">
        Volver al inicio
      </Link>
    </div>
  );
}
