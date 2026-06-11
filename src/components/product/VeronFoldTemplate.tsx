'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Product } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { useLanguage } from '@/context/LanguageContext';

interface Props {
  product: Product;
}

export default function VeronFoldTemplate({ product }: Props) {
  const { addToCart } = useCart();
  const { language } = useLanguage();
  
  const images = product.gallery || [product.image];
  const [mainImage, setMainImage] = useState(images[0]);
  
  const [addGPS, setAddGPS] = useState(false);
  const [addLock, setAddLock] = useState(false);
  const GPS_PRICE = 450;
  const LOCK_PRICE = 150;
  
  const finalPrice = product.price + (addGPS ? GPS_PRICE : 0) + (addLock ? LOCK_PRICE : 0);

  const handlePrevImage = () => {
    const currentIndex = images.indexOf(mainImage);
    const prevIndex = currentIndex === 0 ? images.length - 1 : currentIndex - 1;
    setMainImage(images[prevIndex]);
  };

  const handleNextImage = () => {
    const currentIndex = images.indexOf(mainImage);
    const nextIndex = currentIndex === images.length - 1 ? 0 : currentIndex + 1;
    setMainImage(images[nextIndex]);
  };

  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  const toggleAccordion = (id: string) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  const handleAddToCart = () => {
    const customizedProduct = {
      ...product,
      price: finalPrice,
      name: `${product.name} ${addGPS ? '+ GPS Integrado' : ''} ${addLock ? '+ Seguro Antirrobo' : ''}`.trim()
    };
    addToCart(customizedProduct);
  };

  return (
    <div style={{ backgroundColor: 'var(--background)' }}>
      {/* 1. Hero Section */}
      <section className="container section-padding" style={{ marginTop: '8rem' }}>
        <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '2rem' }}>
          <Link href="/">{language === 'en' ? 'Home' : 'Inicio'}</Link> &gt; <span>VeronFold</span>
        </div>
        
        <div className="grid-responsive-2">
          {/* Left Column: Visual */}
          <div>
            <div style={{ position: 'relative', width: '100%', height: '400px', backgroundColor: '#fff', borderRadius: 'var(--radius-lg)', overflow: 'hidden', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <button onClick={handlePrevImage} style={{ position: 'absolute', left: '10px', backgroundColor: 'rgba(0,0,0,0.5)', color: '#fff', border: 'none', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 2, fontSize: '1.5rem' }}>
                &#10094;
              </button>
              <img src={mainImage} alt={product.name} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
              <button onClick={handleNextImage} style={{ position: 'absolute', right: '10px', backgroundColor: 'rgba(0,0,0,0.5)', color: '#fff', border: 'none', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 2, fontSize: '1.5rem' }}>
                &#10095;
              </button>
            </div>
            <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
              {images.map((img, idx) => (
                <div 
                  key={idx} 
                  onClick={() => setMainImage(img)}
                  style={{ width: '80px', height: '80px', borderRadius: 'var(--radius-sm)', border: mainImage === img ? '2px solid var(--primary)' : '2px solid transparent', cursor: 'pointer', overflow: 'hidden', backgroundColor: '#fff' }}
                >
                  <img src={img} alt={`${product.name} ${idx}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Info & Buy */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>


            <div>
              <h1 className="title-subsection" style={{ margin: '0' }}>VeronFold</h1>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginTop: '0.5rem' }}>
                {language === 'en' ? 'High-performance urban folding electric bike with maximum portability.' : 'Bicicleta eléctrica urbana plegable de alto rendimiento y máxima portabilidad.'}
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span style={{ backgroundColor: '#e2e8f0', color: '#334155', padding: '0.4rem 0.8rem', borderRadius: '0.5rem', fontSize: '0.85rem', fontWeight: '500' }}>⚖️ 15 kg</span>
              <span style={{ backgroundColor: '#e2e8f0', color: '#334155', padding: '0.4rem 0.8rem', borderRadius: '0.5rem', fontSize: '0.85rem', fontWeight: '500' }}>
                🔬 {language === 'en' ? 'Carbon Fiber with Aluminum Alloy' : 'Fibra de Carbono con Aleación de Aluminio'}
              </span>
              <span style={{ backgroundColor: '#e2e8f0', color: '#334155', padding: '0.4rem 0.8rem', borderRadius: '0.5rem', fontSize: '0.85rem', fontWeight: '500' }}>
                🏙️ {language === 'en' ? 'Ideal for city' : 'Ideal para ciudad'}
              </span>
            </div>

            <div style={{ marginTop: '1rem' }}>
              <span style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--primary)', lineHeight: '1' }}>{finalPrice.toLocaleString('es-ES')} €</span>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginLeft: '0.5rem' }}>{language === 'en' ? 'VAT included' : 'IVA incluido'}</span>
            </div>

            <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', padding: '1rem', borderRadius: 'var(--radius-md)', position: 'relative' }}>
              <div style={{ position: 'absolute', top: '-10px', right: '15px', backgroundColor: '#f59e0b', color: 'white', fontSize: '0.7rem', padding: '0.2rem 0.6rem', borderRadius: '1rem', fontWeight: 'bold' }}>
                ⭐ {language === 'en' ? 'The Most Practical' : 'La Más Práctica'}
              </div>
              <h4 style={{ margin: '0 0 0.5rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                🔋 {language === 'en' ? 'Urban range up to 60km' : 'Autonomía urbana hasta 60km'}
              </h4>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                {language === 'en' ? 'Move around the city for days without worrying about recharging thanks to its premium lithium battery.' : 'Desplázate por toda la ciudad durante días sin preocuparte de recargar gracias a su batería premium de litio.'}
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', cursor: 'pointer', padding: '0.8rem', border: addGPS ? '2px solid var(--primary)' : '1px solid #cbd5e1', borderRadius: 'var(--radius-sm)', transition: 'all 0.2s' }}>
                <input type="checkbox" checked={addGPS} onChange={(e) => setAddGPS(e.target.checked)} style={{ width: '18px', height: '18px', accentColor: 'var(--primary)' }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: '600' }}>{language === 'en' ? 'Add integrated GPS' : 'Añadir GPS integrado'}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{language === 'en' ? 'Real-time location and app alarm' : 'Localización en tiempo real y alarma en app'}</div>
                </div>
                <div style={{ fontWeight: 'bold' }}>+{GPS_PRICE}€</div>
              </label>

              <label style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', cursor: 'pointer', padding: '0.8rem', border: addLock ? '2px solid var(--primary)' : '1px solid #cbd5e1', borderRadius: 'var(--radius-sm)', transition: 'all 0.2s' }}>
                <input type="checkbox" checked={addLock} onChange={(e) => setAddLock(e.target.checked)} style={{ width: '18px', height: '18px', accentColor: 'var(--primary)' }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: '600' }}>{language === 'en' ? 'Add anti-theft insurance' : 'Añadir seguro antirrobo'}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{language === 'en' ? 'Full coverage during the first year' : 'Cobertura total durante el primer año'}</div>
                </div>
                <div style={{ fontWeight: 'bold' }}>+{LOCK_PRICE}€</div>
              </label>
            </div>

            <div style={{ color: '#16a34a', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
              {language === 'en' ? 'In Stock - Available for immediate shipping' : 'En Stock - Disponible para envío inmediato'}
            </div>

            <button 
              onClick={handleAddToCart}
              style={{ width: '100%', padding: '1.2rem', backgroundColor: 'var(--primary)', color: 'var(--btn-primary-text)', fontSize: '1.2rem', fontWeight: '800', border: 'none', borderRadius: 'var(--radius-sm)', cursor: 'pointer', boxShadow: '0 8px 20px rgba(57, 255, 20, 0.4)', transition: 'transform 0.2s' }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              {language === 'en' ? 'Add to cart' : 'Añadir al carrito'} - {finalPrice.toLocaleString('es-ES')} €
            </button>


          </div>
        </div>
      </section>

      {/* 2. Especificaciones Técnicas */}
      <section className="container section-padding">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <p style={{ color: 'var(--primary)', fontWeight: '700', margin: '0 0 0.5rem 0', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px' }}>
            {language === 'en' ? 'Specifications' : 'Especificaciones'}
          </p>
          <h2 className="title-subsection" style={{ margin: 0 }}>
            {language === 'en' ? 'Technical Features' : 'Características Técnicas'}
          </h2>
        </div>

        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {(language === 'en' ? [
            { id: 'dimensions', title: 'Folded and Unfolded Dimensions', content: 'Unfolded dimensions:\nTotal length: 165 cm\nTotal height: 105 cm\nTotal width: 60 cm\n\nFolded dimensions:\nLength: 85 cm\nHeight: 70 cm\nWidth: 45 cm\n\nFast and intuitive folding in just 3 steps for easy transport.' },
            { id: 'weight', title: 'Weight and Capacity', content: 'Ultra-light weight: 15 kg (battery included). Supports a maximum load of 100 kg. Reinforced folding frame at the central axis.' },
            { id: 'performance', title: 'Urban Performance', content: 'Assistance up to 25 km/h. Urban range up to 60 km. Perfect for daily commutes combined with public transport.' },
            { id: 'motor', title: 'Motor and Battery', content: 'High-performance 250W Brushless motor in the rear wheel. Integrated and easily removable premium lithium battery. Full charge in 4 hours.' },
            { id: 'materials', title: 'Materials and Security', content: 'Frame made of carbon fiber with corrosion-resistant aluminum alloy. Hydraulic disc brakes on both wheels for safe stops.' }
          ] : [
            { id: 'dimensions', title: 'Dimensiones Plegada y Desplegada', content: 'Dimensiones desplegada:\nLongitud total: 165 cm\nAltura total: 105 cm\nAnchura total: 60 cm\n\nDimensiones plegada:\nLongitud: 85 cm\nAltura: 70 cm\nAnchura: 45 cm\n\nPlegado rápido e intuitivo en solo 3 pasos para facilitar el transporte.' },
            { id: 'weight', title: 'Peso y Capacidad', content: 'Peso ultra ligero: 15 kg (batería incluida). Soporta una carga máxima de 100 kg. Cuadro plegable reforzado en el eje central.' },
            { id: 'performance', title: 'Rendimiento Urbano', content: 'Asistencia hasta 25 km/h. Autonomía urbana de hasta 60 km. Perfecta para trayectos diarios combinados con transporte público.' },
            { id: 'motor', title: 'Motor y Batería', content: 'Motor Brushless de 250W de alto rendimiento en la rueda trasera. Batería de litio premium integrada y fácilmente extraíble. Carga completa en 4 horas.' },
            { id: 'materials', title: 'Materiales y Seguridad', content: 'Cuadro fabricado en fibra de carbono con aleación de aluminio resistente a la corrosión. Frenos de disco hidráulicos en ambas ruedas para detenciones seguras.' }
          ]).map((spec) => (
            <div key={spec.id} style={{ border: '1px solid #e2e8f0', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
              <button 
                onClick={() => toggleAccordion(spec.id)}
                style={{ width: '100%', padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: openAccordion === spec.id ? '#f8fafc' : '#fff', border: 'none', cursor: 'pointer', fontWeight: 'bold', fontSize: '1.1rem' }}
              >
                {spec.title}
                <span style={{ transform: openAccordion === spec.id ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s' }}>▼</span>
              </button>
              {openAccordion === spec.id && (
                <div style={{ padding: '0 1.5rem 1.5rem 1.5rem', background: '#f8fafc', color: 'var(--text-muted)' }}>
                  <hr style={{ borderTop: '1px solid #e2e8f0', borderBottom: 'none', margin: '0 0 1rem 0' }} />
                  <p style={{ margin: 0, whiteSpace: 'pre-line' }}>{spec.content}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 3. Características Principales (Z-Pattern) */}
      <section className="container section-padding" style={{ backgroundColor: '#f8fafc', borderRadius: 'var(--radius-lg)' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <p style={{ color: 'var(--primary)', fontWeight: '700', margin: '0 0 0.5rem 0', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px' }}>
            {language === 'en' ? 'Why Choose Us' : 'Por Qué Elegirnos'}
          </p>
          <h2 className="title-subsection" style={{ margin: 0 }}>
            {language === 'en' ? 'Key Features' : 'Características Principales'}
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6rem' }}>
          {/* Block 1 */}
          <div className="flex-responsive" style={{ alignItems: 'center' }}>
            <div style={{ flex: '1 1 400px' }}>
              <div style={{ width: '48px', height: '48px', backgroundColor: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', color: 'var(--btn-primary-text)' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line></svg>
              </div>
              <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>
                {language === 'en' ? 'Smart Folding in 3 Seconds' : 'Plegado Inteligente en 3 Segundos'}
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '1.5rem' }}>
                {language === 'en' 
                  ? 'The freedom to take your bike everywhere. Its hidden hinge system allows for quick and compact folding without compromising structural rigidity.'
                  : 'La libertad de llevar tu bici a todas partes. Su sistema de bisagras ocultas permite un plegado rápido y compacto sin comprometer la rigidez estructural.'}
              </p>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                {(language === 'en' ? [
                  'Takes up 60% less space when folded.', 
                  'Perfect for combining with train, subway, or car.', 
                  'Integrated folding pedals.'
                ] : [
                  'Ocupa un 60% menos de espacio plegada.', 
                  'Perfecta para combinar con tren, metro o coche.', 
                  'Pedales plegables integrados.'
                ]).map((item, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ color: 'var(--primary)' }}>✓</span> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ flex: '1 1 400px', height: '400px', backgroundColor: '#e2e8f0', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
              <img src="/images/veron-fold-2.jpg" alt="Plegable" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>

          {/* Block 2 */}
          <div className="flex-responsive" style={{ flexWrap: 'wrap-reverse', alignItems: 'center' }}>
            <div style={{ flex: '1 1 400px', height: '400px', backgroundColor: '#e2e8f0', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
              <img src="/images/veron-fold-3.jpg" alt="Motor Brushless" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ flex: '1 1 400px' }}>
              <div style={{ width: '48px', height: '48px', backgroundColor: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', color: 'var(--btn-primary-text)' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
              </div>
              <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>
                {language === 'en' ? 'Silent Performance' : 'Rendimiento Silencioso'}
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '1.5rem' }}>
                {language === 'en' 
                  ? 'Navigate urban traffic effortlessly. Its 250W Brushless motor silently assists you so you reach your destination fresh and sweat-free.'
                  : 'Navega por el tráfico urbano sin esfuerzo. Su motor Brushless de 250W te asiste silenciosamente para que llegues a tu destino fresco y sin sudar.'}
              </p>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                {(language === 'en' ? [
                  'Instant response motor at traffic lights.', 
                  'Assistance adaptable to your needs.', 
                  '7-speed Shimano transmission.'
                ] : [
                  'Motor de respuesta instantánea en semáforos.', 
                  'Asistencia adaptable a tus necesidades.', 
                  'Transmisión Shimano de 7 velocidades.'
                ]).map((item, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ color: 'var(--primary)' }}>✓</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Block 3 */}
          <div className="flex-responsive" style={{ alignItems: 'center' }}>
            <div style={{ flex: '1 1 400px' }}>
              <div style={{ width: '48px', height: '48px', backgroundColor: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', color: 'var(--btn-primary-text)' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20"></path><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
              </div>
              <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>
                {language === 'en' ? 'Invisible Urban Battery' : 'Batería Urbana Invisible'}
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '1.5rem' }}>
                {language === 'en' 
                  ? 'Elegance meets functionality. Premium lithium battery fully integrated into the chassis guarantees days without charging.'
                  : 'La elegancia se une a la funcionalidad. Batería premium de litio totalmente integrada en el chasis que te garantiza días sin cargarla.'}
              </p>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                {(language === 'en' ? [
                  'Urban range up to 60 real km.', 
                  'Fast and safe extraction design.', 
                  'BMS security system against overloads.'
                ] : [
                  'Autonomía urbana hasta 60km reales.', 
                  'Diseño de extracción rápida y segura.', 
                  'Sistema de seguridad BMS contra sobrecargas.'
                ]).map((item, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ color: 'var(--primary)' }}>✓</span> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ flex: '1 1 400px', height: '400px', backgroundColor: '#e2e8f0', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
              <img src="/images/veron-fold-4.jpg" alt="Batería integrada" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Reseñas / Opiniones */}
      <section className="container section-padding">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', gap: '2rem' }}>
          <div>
            <p style={{ color: 'var(--primary)', fontWeight: '700', margin: '0 0 0.5rem 0', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px' }}>
              {language === 'en' ? 'Reviews' : 'Opiniones'}
            </p>
            <h2 className="title-subsection" style={{ margin: 0 }}>
              {language === 'en' ? 'What Our Customers Say' : 'Lo Que Dicen Nuestros Clientes'}
            </h2>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '1.5rem', color: '#f59e0b', letterSpacing: '2px' }}>★★★★★</div>
            <p style={{ margin: 0, fontWeight: 'bold' }}>
              {language === 'en' ? '4.8 stars with 400+ reviews' : '4.8 estrellas con +400 reseñas'}
            </p>
          </div>
        </div>

        <div className="grid-responsive-3" style={{ marginBottom: '3rem' }}>
          {(language === 'en' ? [
            { text: "I love how easy it folds. I put it in the trunk of my car every day and move around the city center really fast.", name: "Sara P.", loc: "Seville, Spain" },
            { text: "I've been using it for 3 months to go to work. I save a lot on gas and I don't sweat at all thanks to the silent motor.", name: "Daniel C.", loc: "Bilbao, Spain" },
            { text: "Perfect for the city. You can feel the quality of the materials, it doesn't make strange noises and the battery lasts me almost all week.", name: "Lucía M.", loc: "Alicante, Spain" }
          ] : [
            { text: "Me encanta lo fácil que se pliega. La meto en el maletero de mi coche todos los días y me muevo por el centro de la ciudad rapidísimo.", name: "Sara P.", loc: "Sevilla, España" },
            { text: "Llevo 3 meses usándola para ir al trabajo. Ahorro un montón en gasolina y encima no sudo nada gracias al motor silencioso.", name: "Daniel C.", loc: "Bilbao, España" },
            { text: "Perfecta para ciudad. La calidad de los materiales se nota, no hace ruidos extraños y la batería me dura casi toda la semana.", name: "Lucía M.", loc: "Alicante, España" }
          ]).map((review, idx) => (
            <div key={idx} style={{ backgroundColor: '#fff', padding: '2rem', borderRadius: 'var(--radius-md)', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
              <div style={{ color: '#f59e0b', marginBottom: '1rem', letterSpacing: '2px' }}>★★★★★</div>
              <p style={{ fontStyle: 'italic', color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: '1.6' }}>"{review.text}"</p>
              <div>
                <span style={{ fontWeight: 'bold', display: 'block' }}>{review.name}</span>
                <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>{review.loc}</span>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center' }}>
          <Link href="/opiniones" className="btn btn-secondary" style={{ padding: '1rem 2rem', fontWeight: 'bold' }}>
            {language === 'en' ? 'View all reviews ->' : 'Ver todas las opiniones ->'}
          </Link>
        </div>
      </section>


    </div>
  );
}
