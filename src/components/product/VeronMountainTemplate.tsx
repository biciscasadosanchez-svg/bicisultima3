'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Product } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { useLanguage } from '@/context/LanguageContext';

interface Props {
  product: Product;
}

export default function VeronMountainTemplate({ product }: Props) {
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
          <Link href="/">{language === 'en' ? 'Home' : 'Inicio'}</Link> &gt; <span>VeronMountain</span>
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
              <h1 className="title-subsection" style={{ margin: '0' }}>VeronMountain</h1>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginTop: '0.5rem' }}>
                {language === 'en' ? 'Ultralight electric bike made of carbon fiber and aluminum alloy.' : 'Bicicleta eléctrica ultraligera de aleación de fibra de carbono y aluminio.'}
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span style={{ backgroundColor: '#e2e8f0', color: '#334155', padding: '0.4rem 0.8rem', borderRadius: '0.5rem', fontSize: '0.85rem', fontWeight: '500' }}>⚖️ 18 kg</span>
              <span style={{ backgroundColor: '#e2e8f0', color: '#334155', padding: '0.4rem 0.8rem', borderRadius: '0.5rem', fontSize: '0.85rem', fontWeight: '500' }}>
                🔬 {language === 'en' ? 'Carbon Fiber & Aluminum Alloy' : 'Aleación de Fibra de Carbono y Aluminio'}
              </span>
              <span style={{ backgroundColor: '#e2e8f0', color: '#334155', padding: '0.4rem 0.8rem', borderRadius: '0.5rem', fontSize: '0.85rem', fontWeight: '500' }}>
                ⛰️ {language === 'en' ? 'City/Mountain ready' : 'Apta para ciudad/montaña'}
              </span>
            </div>

            <div style={{ marginTop: '1rem' }}>
              <span style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--primary)', lineHeight: '1' }}>{finalPrice.toLocaleString('es-ES')} €</span>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginLeft: '0.5rem' }}>{language === 'en' ? 'VAT included' : 'IVA incluido'}</span>
            </div>

            <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', padding: '1rem', borderRadius: 'var(--radius-md)', position: 'relative' }}>
              <div style={{ position: 'absolute', top: '-10px', right: '15px', backgroundColor: '#f59e0b', color: 'white', fontSize: '0.7rem', padding: '0.2rem 0.6rem', borderRadius: '1rem', fontWeight: 'bold' }}>
                ⭐ {language === 'en' ? 'Popular Among Our Customers' : 'Popular entre Nuestros Clientes'}
              </div>
              <h4 style={{ margin: '0 0 0.5rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                🔋 {language === 'en' ? 'Up to 80km Range' : 'Autonomía hasta 80km'}
              </h4>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                {language === 'en' ? 'Exceptional optimized battery capacity with a powerful 250W motor for seamless performance.' : 'Capacidad excepcional de batería optimizada con un potente motor de 250W para un rendimiento sin interrupciones.'}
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
            { id: 'dimensions', title: 'Dimensions', content: 'Total length: 190 cm (Measured from the end of the front wheel rubber to the end of the rear wheel).\n\nTotal height: 110 cm (Measured from the ground to the highest part of the handlebar).\n\nTotal width: 78 cm (Standard handlebar width on mountain bikes to ensure good control and stability).\n\nWheelbase: 122 cm (The distance from the center of the front wheel axle to the center of the rear axle).' },
            { id: 'weight', title: 'Weight and Capacity', content: 'Total bike weight: 18 kg (including battery). Maximum supported weight: 100 kg. Balanced chassis with low center of gravity.' },
            { id: 'performance', title: 'Performance', content: 'Maximum assisted speed: 25 km/h (EU legal). Maximum range: 80 km. Climable grade: 20 degrees, perfect for highly demanding environments.' },
            { id: 'motor', title: 'Motor and Battery', content: 'Motor power: 250W High-Torque brushless. Full charge time in less than 3 hours. Integrated lithium-ion battery, removable with key.' },
            { id: 'materials', title: 'Materials', content: 'Frame made of carbon fiber with aerospace aluminum alloy. Shimano hydraulic disc brakes. Maxxis high-traction anti-puncture tires.' }
          ] : [
            { id: 'dimensions', title: 'Dimensiones', content: 'Longitud total: 190 cm (Medida desde el extremo de la goma de la rueda delantera hasta el extremo de la rueda trasera).\n\nAltura total: 110 cm (Medida desde el suelo hasta la parte más alta del manillar).\n\nAnchura total: 78 cm (Es la medida estándar de ancho del manillar en bicicletas de montaña para garantizar un buen control y estabilidad).\n\nDistancia entre ejes (Wheelbase): 122 cm (La distancia desde el centro del eje de la rueda delantera hasta el centro del eje de la trasera).' },
            { id: 'weight', title: 'Peso y Capacidad', content: 'Peso total de la bicicleta: 18 kg (incluyendo batería). Peso máximo soportado: 100 kg. Chasis equilibrado con bajo centro de gravedad.' },
            { id: 'performance', title: 'Rendimiento', content: 'Velocidad máxima asistida: 25 km/h (legal EU). Autonomía máxima: 80 km. Pendiente superable: 20 grados, perfecta para entornos de alta exigencia.' },
            { id: 'motor', title: 'Motor y Batería', content: 'Potencia del motor: 250W High-Torque sin escobillas. Tiempo de carga completa en menos de 3 horas. Batería de iones de litio integrada y extraíble con llave.' },
            { id: 'materials', title: 'Materiales', content: 'Cuadro fabricado en fibra de carbono con aleación de aluminio aeroespacial. Frenos de disco hidráulicos Shimano. Neumáticos Maxxis anti-pinchazos de alta tracción.' }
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
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path><line x1="4" y1="22" x2="4" y2="15"></line></svg>
              </div>
              <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>
                {language === 'en' ? 'Ultralight: Only 18 kg Total Weight' : 'Ultraligera: Solo 18 kg de Peso Total'}
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '1.5rem' }}>
                {language === 'en' 
                  ? 'Thanks to the innovative use of carbon fiber alloy combined with aluminum, we have achieved an incredibly strong and exceptionally lightweight chassis.'
                  : 'Gracias al uso innovador de aleación de fibra de carbono combinada con aluminio, hemos logrado un chasis increíblemente resistente y excepcionalmente ligero.'}
              </p>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                {(language === 'en' ? [
                  'Ease of daily transport.', 
                  'Better handling and maneuverability in difficult terrains.', 
                  'Battery saving due to lower static load.'
                ] : [
                  'Facilidad de transporte en el día a día.', 
                  'Mejor manejabilidad y maniobrabilidad en terrenos difíciles.', 
                  'Ahorro de batería por la menor carga estática.'
                ]).map((item, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ color: 'var(--primary)' }}>✓</span> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ flex: '1 1 400px', height: '400px', backgroundColor: '#e2e8f0', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
              <img src="/images/veron-mountain-2.jpg" alt="Ultraligera" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>

          {/* Block 2 */}
          <div className="flex-responsive" style={{ flexWrap: 'wrap-reverse', alignItems: 'center' }}>
            <div style={{ flex: '1 1 400px', height: '400px', backgroundColor: '#e2e8f0', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
              <img src="/images/veron-mountain-3.jpg" alt="Autonomía" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ flex: '1 1 400px' }}>
              <div style={{ width: '48px', height: '48px', backgroundColor: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', color: 'var(--btn-primary-text)' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20"></path><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
              </div>
              <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>
                {language === 'en' ? 'Extreme Autonomy' : 'Autonomía Extrema'}
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '1.5rem' }}>
                {language === 'en' 
                  ? 'With the latest high-density cell technology, the battery hidden in the frame guarantees days of commuting without the need for continuous recharging.'
                  : 'Con la última tecnología de celdas de alta densidad, la batería oculta en el cuadro te garantiza días de desplazamiento sin necesidad de recarga continua.'}
              </p>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                {(language === 'en' ? [
                  'Up to 80km on a single charge in Eco mode.', 
                  'Ultra-fast charging: 100% in less than 3 hours.', 
                  'Removable battery to charge at home or the office.'
                ] : [
                  'Hasta 80km con una sola carga en modo Eco.', 
                  'Carga ultrarrápida: 100% en menos de 3 horas.', 
                  'Batería extraíble para cargar en casa o la oficina.'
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
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
              </div>
              <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>
                {language === 'en' ? 'Great Power' : 'Gran Potencia'}
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '1.5rem' }}>
                {language === 'en' 
                  ? 'Overcome any obstacle thanks to the powerful motor located in the rear hub. Designed for extreme slopes and demanding journeys.'
                  : 'Supera cualquier obstáculo gracias al potente motor ubicado en el buje trasero. Diseñado para pendientes extremas y trayectos exigentes.'}
              </p>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                {(language === 'en' ? [
                  'Silent 250W brushless motor.', 
                  'Dynamic pedal-sensitive assistance.', 
                  'Overcomes 20% slopes effortlessly.'
                ] : [
                  'Motor sin escobillas silencioso de 250W.', 
                  'Asistencia dinámica sensible al pedaleo.', 
                  'Supera pendientes del 20% sin esfuerzo.'
                ]).map((item, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ color: 'var(--primary)' }}>✓</span> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ flex: '1 1 400px', height: '400px', backgroundColor: '#e2e8f0', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
              <img src="/images/veron-mountain-4.jpg" alt="Potencia" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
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
              {language === 'en' ? '4.9 stars with 2000+ reviews' : '4.9 estrellas con +2000 reseñas'}
            </p>
          </div>
        </div>

        <div className="grid-responsive-3" style={{ marginBottom: '3rem' }}>
          {(language === 'en' ? [
            { text: "Simply incredible. The range is real, I did 75km in the mountains and it still had battery left. Highly recommended.", name: "Carlos M.", loc: "Madrid, Spain" },
            { text: "The design is beautiful and the carbon fiber finishes are top notch. I go up the hills in my city as if they were flat.", name: "Laura G.", loc: "Barcelona, Spain" },
            { text: "It arrived in 24h perfectly packaged. The quality of the Shimano motor and brakes is of a 5000€ bike.", name: "Javier R.", loc: "Valencia, Spain" }
          ] : [
            { text: "Simplemente increíble. La autonomía es real, he hecho 75km en montaña y aún le quedaba batería. Muy recomendada.", name: "Carlos M.", loc: "Madrid, España" },
            { text: "El diseño es precioso y los acabados en fibra de carbono son top. Subo las cuestas de mi ciudad como si fueran llano.", name: "Laura G.", loc: "Barcelona, España" },
            { text: "Llegó en 24h perfectamente empaquetada. La calidad del motor Shimano y los frenos es de bicicleta de 5000€.", name: "Javier R.", loc: "Valencia, España" }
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
