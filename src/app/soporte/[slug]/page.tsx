import React from 'react';
import Link from 'next/link';

interface Props {
  params: { slug: string };
}

export default async function SoportePage({ params }: Props) {
  const resolvedParams = await params;
  const title = resolvedParams.slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

  return (
    <div className="container" style={{ padding: '2rem', marginTop: '8rem', minHeight: '60vh', textAlign: 'center' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '2rem' }}>{title}</h1>
      <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
        Nuestro equipo técnico está recopilando toda la información de soporte, manuales y garantías.
        Pronto podrás consultar todos los detalles aquí.
      </p>
      <Link href="/contacto" className="btn btn-primary" style={{ marginRight: '1rem' }}>
        Contactar Soporte
      </Link>
      <Link href="/" className="btn btn-secondary">
        Volver al inicio
      </Link>
    </div>
  );
}
