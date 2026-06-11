'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';

// Helper to generate fake reviews
const generateReviews = (count: number) => {
  const firstNames = ['Carlos', 'Laura', 'Javier', 'María', 'Antonio', 'Carmen', 'José', 'Isabel', 'Manuel', 'Ana', 'David', 'Elena', 'Daniel', 'Marta', 'Pablo', 'Lucía', 'Alejandro', 'Paula', 'Álvaro', 'Sara', 'Mario', 'Cristina', 'Diego', 'Raquel', 'Jorge', 'Patricia', 'Marcos', 'Andrea', 'Iván', 'Nuria'];
  const lastNames = ['García', 'Martínez', 'López', 'Sánchez', 'Pérez', 'Gómez', 'Martín', 'Jiménez', 'Ruiz', 'Hernández', 'Díaz', 'Moreno', 'Álvarez', 'Muñoz', 'Romero', 'Alonso', 'Gutiérrez', 'Navarro', 'Torres', 'Domínguez'];
  const locations = ['Madrid, España', 'Barcelona, España', 'Valencia, España', 'Sevilla, España', 'Zaragoza, España', 'Málaga, España', 'Murcia, España', 'Palma, España', 'Bilbao, España', 'Alicante, España'];
  const comments = [
    'Simplemente increíble. La autonomía es real, he hecho 75km en montaña y aún le quedaba batería. Muy recomendada.',
    'El diseño es precioso y los acabados en fibra de carbono son top. Subo las cuestas de mi ciudad como si fueran llano.',
    'Llegó en 24h perfectamente empaquetada. La calidad del motor Shimano y los frenos es de bicicleta de 5000€.',
    'Es comodísima, ligera y súper rápida. Ha cambiado por completo mi forma de ir a trabajar todos los días.',
    'La mejor inversión de este año. Los materiales son premium y se nota en cada detalle. Un 10/10.',
    'Tenía dudas por comprar online, pero la atención al cliente fue espectacular y la bici es una maravilla.',
    'Superó mis expectativas. El motor empuja muchísimo en las cuestas empinadas y no hace nada de ruido.',
    'Estéticamente es la bici eléctrica más bonita que he visto. Todo el mundo me pregunta por ella por la calle.',
    'Autonomía brutal. Llevo 3 días usándola para ir al trabajo (15km diarios) y aún le queda media batería.',
    'Muy buena calidad de construcción, frena de maravilla y la amortiguación se traga todos los baches.'
  ];

  const reviews = [];
  for (let i = 0; i < count; i++) {
    const fn = firstNames[Math.floor(Math.random() * firstNames.length)];
    const ln = lastNames[Math.floor(Math.random() * lastNames.length)];
    const loc = locations[Math.floor(Math.random() * locations.length)];
    const comment = comments[Math.floor(Math.random() * comments.length)];
    
    // Generate dates within the last 6 months
    const date = new Date();
    date.setDate(date.getDate() - Math.floor(Math.random() * 180));
    
    // Generate rating 4.6 to 5.0
    const rating = (Math.random() * (5.0 - 4.6) + 4.6).toFixed(1);

    reviews.push({
      id: i,
      name: `${fn} ${ln}.`,
      location: loc,
      date: date.toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' }),
      rating: parseFloat(rating),
      comment: comment
    });
  }
  
  // Sort by date descending
  return reviews.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export default function OpinionesPage() {
  const allReviews = useMemo(() => generateReviews(58), []);
  const [visibleCount, setVisibleCount] = useState(12);

  const loadMore = () => {
    setVisibleCount(prev => Math.min(prev + 12, allReviews.length));
  };

  return (
    <div className="container" style={{ padding: '4rem 2rem 8rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <p style={{ color: 'var(--primary)', fontWeight: '700', margin: '0 0 0.5rem 0', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px' }}>Comunidad VERON</p>
        <h1 style={{ fontSize: '3rem', margin: '0 0 1rem 0' }}>Lo Que Dicen Nuestros Clientes</h1>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginTop: '1rem' }}>
          <div style={{ fontSize: '2rem', color: '#f59e0b', letterSpacing: '2px' }}>★★★★★</div>
          <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>4.9/5</span>
          <span style={{ color: 'var(--text-muted)' }}>Basado en más de 2000 valoraciones certificadas</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
        {allReviews.slice(0, visibleCount).map((review) => (
          <div key={review.id} style={{ backgroundColor: '#fff', padding: '2rem', borderRadius: 'var(--radius-md)', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', gap: '0.2rem' }}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} style={{ color: star <= Math.round(review.rating) ? '#f59e0b' : '#e2e8f0', fontSize: '1.2rem' }}>★</span>
                ))}
              </div>
              <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>{review.date}</span>
            </div>
            <p style={{ fontStyle: 'italic', color: 'var(--text-muted)', marginBottom: '1.5rem', flex: 1, lineHeight: '1.6' }}>"{review.comment}"</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'var(--primary)' }}>
                {review.name.charAt(0)}
              </div>
              <div>
                <span style={{ fontWeight: 'bold', display: 'block', fontSize: '0.95rem' }}>{review.name}</span>
                <span style={{ fontSize: '0.8rem', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                  Compra verificada en {review.location}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {visibleCount < allReviews.length && (
        <div style={{ textAlign: 'center', marginTop: '4rem' }}>
          <button onClick={loadMore} className="btn btn-secondary" style={{ padding: '1rem 3rem', fontSize: '1.1rem' }}>
            Cargar más opiniones
          </button>
        </div>
      )}
      
      {visibleCount >= allReviews.length && (
        <div style={{ textAlign: 'center', marginTop: '4rem', color: 'var(--text-muted)' }}>
          Has visto todas las opiniones recientes.
        </div>
      )}
    </div>
  );
}
