'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

export default function NuestraFilosofia() {
  const { language } = useLanguage();
  return (
    <div style={{ backgroundColor: '#fff', color: '#0f172a', marginTop: '8rem' }}>
      
      {/* 2. Sección de Introducción (Cita Destacada) */}
      <section className="section-padding" style={{ backgroundColor: '#f8fafc', textAlign: 'center', borderBottom: '1px solid #e2e8f0' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          <div style={{ fontSize: '6rem', color: 'var(--primary)', lineHeight: '0.5', marginBottom: '2rem', fontFamily: 'serif' }}>
            "
          </div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: '900', lineHeight: '1.4', marginBottom: '3rem', color: '#0f172a' }}>
            {language === 'en' 
              ? 'Our mission is to transform mobility through technological innovation, creating electric bikes that bring freedom and adrenaline back to every rider.'
              : 'Nuestra misión es transformar la movilidad a través de la innovación tecnológica, creando bicicletas eléctricas que devuelven la libertad y la adrenalina a cada ciclista.'}
          </h1>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: '800', letterSpacing: '1px' }}>VERON</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: '600' }}>
              {language === 'en' ? 'Our vision and commitment' : 'Nuestra visión y compromiso'}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Sección de Impacto (Números Grandes) */}
      <section className="container section-padding">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <p style={{ color: 'var(--primary)', fontWeight: '700', margin: '0 0 0.5rem 0', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px' }}>
            {language === 'en' ? 'Our Impact' : 'Nuestro Impacto'}
          </p>
          <h2 className="title-section" style={{ margin: '0 0 1rem 0' }}>
            {language === 'en' ? 'Numbers that Inspire' : 'Números que Inspiran'}
          </h2>
          <p className="text-subtitle" style={{ maxWidth: '600px', margin: '0 auto' }}>
            {language === 'en' 
              ? 'Each number represents a story of adventure and recovered freedom.'
              : 'Cada número representa una historia de aventura y libertad recuperada.'}
          </p>
        </div>

        <div className="grid-responsive-4" style={{ textAlign: 'center' }}>
          {(language === 'en' ? [
            { stat: '2,500+', label: 'Satisfied Riders' },
            { stat: '4.9/5 ⭐', label: 'Average Rating' },
            { stat: '99%', label: 'Successfully Completed Routes' },
            { stat: '24/7', label: 'Technical Support' }
          ] : [
            { stat: '2.500+', label: 'Ciclistas Satisfechos' },
            { stat: '4.9/5 ⭐', label: 'Valoración Media' },
            { stat: '99%', label: 'Rutas Completadas con Éxito' },
            { stat: '24/7', label: 'Soporte Técnico' }
          ]).map((item, i) => (
            <div key={i}>
              <div style={{ fontSize: '3.5rem', fontWeight: '900', color: 'var(--primary)', marginBottom: '0.5rem', lineHeight: '1' }}>{item.stat}</div>
              <div style={{ color: '#64748b', fontWeight: 'bold', fontSize: '1.1rem' }}>{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Sección de Valores */}
      <section className="section-padding" style={{ backgroundColor: '#f8fafc', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <p style={{ color: 'var(--primary)', fontWeight: '700', margin: '0 0 0.5rem 0', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px' }}>
              {language === 'en' ? 'Our Values' : 'Nuestros Valores'}
            </p>
            <h2 className="title-section" style={{ margin: '0 0 1rem 0' }}>
              {language === 'en' ? 'What Defines Us' : 'Lo que Nos Define'}
            </h2>
            <p className="text-subtitle" style={{ maxWidth: '600px', margin: '0 auto' }}>
              {language === 'en' 
                ? 'Values that guide every decision we make in the design of our e-bikes.'
                : 'Valores que guían cada decisión que tomamos en el diseño de nuestras e-bikes.'}
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
            {(language === 'en' ? [
              { 
                icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path></svg>, 
                title: 'Sustainability', 
                desc: 'We promote a green future, reducing the carbon footprint with every kilometer traveled.' 
              },
              { 
                icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.9 1.2 1.5 1.5 2.5"></path><path d="M9 18h6"></path><path d="M10 22h4"></path></svg>, 
                title: 'Innovation', 
                desc: 'We challenge the limits of technology to integrate power and lightness into unique designs.' 
              },
              { 
                icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg>, 
                title: 'Excellence', 
                desc: 'We only use aerospace materials and premium components tested under extreme conditions.' 
              },
              { 
                icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>, 
                title: 'Community', 
                desc: 'We build a family of riders who share the passion for discovering new horizons.' 
              }
            ] : [
              { 
                icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path></svg>, 
                title: 'Sostenibilidad', 
                desc: 'Promovemos un futuro ecológico, reduciendo la huella de carbono con cada kilómetro recorrido.' 
              },
              { 
                icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.9 1.2 1.5 1.5 2.5"></path><path d="M9 18h6"></path><path d="M10 22h4"></path></svg>, 
                title: 'Innovación', 
                desc: 'Desafiamos los límites de la tecnología para integrar potencia y ligereza en diseños únicos.' 
              },
              { 
                icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg>, 
                title: 'Excelencia', 
                desc: 'Solo utilizamos materiales aeroespaciales y componentes premium probados en condiciones extremas.' 
              },
              { 
                icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>, 
                title: 'Comunidad', 
                desc: 'Construimos una familia de ciclistas que comparten la pasión por descubrir nuevos horizontes.' 
              }
            ]).map((val, i) => (
              <div key={i} style={{ flex: '1 1 300px', maxWidth: '450px', backgroundColor: '#fff', padding: '2.5rem 2rem', borderRadius: 'var(--radius-lg)', boxShadow: '0 10px 25px rgba(0,0,0,0.05)', textAlign: 'center', transition: 'transform 0.3s ease' }} onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                <div style={{ width: '64px', height: '64px', backgroundColor: 'var(--primary)', color: 'var(--btn-primary-text)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
                  {val.icon}
                </div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#0f172a' }}>{val.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: '1.6' }}>{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Sección de Filosofía de Producto (Layout Dividido) */}
      <section className="container section-padding">
        <div className="grid-responsive-2" style={{ alignItems: 'center' }}>
          {/* Izquierda */}
          <div>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>
              {language === 'en' ? 'The Rider at the Center of Design' : 'El Ciclista en el Centro del Diseño'}
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '1.5rem', lineHeight: '1.8' }}>
              {language === 'en' 
                ? 'We believe that an electric bike should be an extension of the rider, not a burden. That is why we have invested years in Veron, analyzing the ergonomics and motor response on every type of terrain.'
                : 'Creemos que una bicicleta eléctrica debe ser una extensión del ciclista, no una carga. Por eso hemos invertido años en Veron, analizando la ergonomía y la respuesta del motor en cada tipo de terreno.'}
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '2.5rem', lineHeight: '1.8' }}>
              {language === 'en' 
                ? 'Thanks to the extensive use of carbon fiber and the integration of lightweight alloys, we have managed to eliminate dead weight, achieving an agility that redefines what an e-bike can do.'
                : 'Gracias al uso extensivo de la fibra de carbono y la integración de aleaciones ligeras, hemos conseguido eliminar el peso muerto, logrando una agilidad que redefine lo que una e-bike puede hacer.'}
            </p>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '3rem' }}>
              {(language === 'en' ? [
                'Premium quality materials', 
                '2-year warranty', 
                'Specialized technical support', 
                'Free 24h shipping', 
                'Flexible financing', 
                'Premium components'
              ] : [
                'Materiales de primera calidad', 
                'Garantía de 2 años', 
                'Soporte técnico especializado', 
                'Envío gratuito 24h', 
                'Financiación flexible', 
                'Componentes premium'
              ]).map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                  <span style={{ color: 'var(--primary)', fontSize: '1.2rem', fontWeight: 'bold' }}>✓</span>
                  <span style={{ color: '#334155', fontWeight: '500' }}>{item}</span>
                </div>
              ))}
            </div>

            <div className="flex-responsive" style={{ gap: '1rem' }}>
              <Link href="/veron-mountain" className="btn btn-primary btn-full-mobile" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                {language === 'en' ? 'Discover VeronMountain →' : 'Descubre VeronMountain →'}
              </Link>
              <Link href="/veron-fold" className="btn btn-primary btn-full-mobile" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                {language === 'en' ? 'Discover VeronFold →' : 'Descubre VeronFold →'}
              </Link>
            </div>
          </div>

          {/* Derecha */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ backgroundColor: '#fff', borderRadius: 'var(--radius-xl)', padding: '3rem', position: 'relative', height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Link href="/veron-mountain" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', width: '100%' }}>
                <img src="/images/veron-mountain.jpg" alt="Veron Mountain E-bike Ligera" style={{ maxWidth: '120%', maxHeight: '100%', objectFit: 'contain', filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.1))', zIndex: 2, cursor: 'pointer' }} />
              </Link>
              
              <div style={{ position: 'absolute', bottom: '-20px', right: '20px', backgroundColor: '#fff', padding: '1rem 1.5rem', borderRadius: 'var(--radius-md)', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', zIndex: 3, display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ color: 'var(--primary)', fontSize: '2rem', fontWeight: '900', lineHeight: 1 }}>18 kg</div>
                <div style={{ color: '#334155', fontSize: '0.9rem', fontWeight: 'bold', maxWidth: '120px', lineHeight: 1.2 }}>
                  {language === 'en' ? 'The lightest e-bike in its class' : 'La e-bike más ligera de su clase'}
                </div>
              </div>
            </div>

            <div style={{ backgroundColor: '#fff', borderRadius: 'var(--radius-xl)', padding: '3rem', position: 'relative', height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Link href="/veron-fold" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', width: '100%' }}>
                <img src="/images/veron-fold.jpg" alt="Veron Fold E-bike Plegable" style={{ maxWidth: '120%', maxHeight: '100%', objectFit: 'contain', filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.1))', zIndex: 2, cursor: 'pointer' }} />
              </Link>
              
              <div style={{ position: 'absolute', bottom: '-20px', right: '20px', backgroundColor: '#fff', padding: '1rem 1.5rem', borderRadius: 'var(--radius-md)', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', zIndex: 3, display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ color: 'var(--primary)', fontSize: '2rem', fontWeight: '900', lineHeight: 1 }}>15 kg</div>
                <div style={{ color: '#334155', fontSize: '0.9rem', fontWeight: 'bold', maxWidth: '120px', lineHeight: 1.2 }}>
                  {language === 'en' ? 'Maximum portability in the city' : 'Máxima portabilidad en la ciudad'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Línea de Tiempo (Nuestra Historia) */}
      <section className="section-padding" style={{ backgroundColor: '#0f172a', color: '#fff' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <p style={{ color: 'var(--primary)', fontWeight: '700', margin: '0 0 0.5rem 0', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px' }}>
              {language === 'en' ? 'Our History' : 'Nuestra Historia'}
            </p>
            <h2 className="title-section" style={{ margin: '0 0 1rem 0' }}>
              {language === 'en' ? 'The Path of Innovation' : 'El Camino de la Innovación'}
            </h2>
          </div>

          <div style={{ position: 'relative', maxWidth: '800px', margin: '0 auto' }}>
            {/* Línea Central */}
            <div style={{ position: 'absolute', top: 0, bottom: 0, left: '50%', width: '4px', backgroundColor: '#334155', transform: 'translateX(-50%)' }}></div>

            {(language === 'en' ? [
              { 
                phase: 'Phase I', 
                title: 'The Beginning of a Dream', 
                desc: 'We founded Veron with a simple question in mind: Why do electric bikes have to be so heavy and hard to handle? Thus began our quest for geometric and material perfection.',
                align: 'left'
              },
              { 
                phase: 'Phase II', 
                title: 'First Generation', 
                desc: 'We developed the first functional prototype. A chassis that cleverly hid the battery and a motor that offered silent assistance, laying the foundation for our current design.',
                align: 'right'
              },
              { 
                phase: 'Phase III', 
                title: 'Carbon Innovation', 
                desc: 'We introduced the use of aerospace carbon fiber combined with aluminum alloys. This allowed us to drastically reduce weight without compromising rigidity or safety.',
                align: 'left'
              },
              { 
                phase: 'Phase IV', 
                title: 'The Expansion', 
                desc: 'Today, our line includes the all-terrain VeronMountain and the agile VeronFold, conquering streets and mountains across Europe and redefining the industry standard.',
                align: 'right'
              }
            ] : [
              { 
                phase: 'Fase I', 
                title: 'El inicio de un Sueño', 
                desc: 'Fundamos Veron con una simple pregunta en mente: ¿Por qué las bicicletas eléctricas tienen que ser tan pesadas y difíciles de manejar? Así comenzó nuestra búsqueda de la perfección geométrica y material.',
                align: 'left'
              },
              { 
                phase: 'Fase II', 
                title: 'Primera Generación', 
                desc: 'Desarrollamos el primer prototipo funcional. Un chasis que ocultaba la batería de forma inteligente y un motor que ofrecía una asistencia silenciosa, sentando las bases de nuestro diseño actual.',
                align: 'right'
              },
              { 
                phase: 'Fase III', 
                title: 'Innovación en Carbono', 
                desc: 'Introdujimos el uso de fibra de carbono aeroespacial combinada con aleaciones de aluminio. Esto nos permitió reducir el peso drásticamente sin comprometer la rigidez ni la seguridad.',
                align: 'left'
              },
              { 
                phase: 'Fase IV', 
                title: 'La Expansión', 
                desc: 'Hoy en día, nuestra línea incluye la todoterreno VeronMountain y la ágil VeronFold, conquistando calles y montañas en toda Europa y redefiniendo el estándar de la industria.',
                align: 'right'
              }
            ]).map((event, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: event.align === 'left' ? 'flex-start' : 'flex-end', alignItems: 'center', position: 'relative', marginBottom: '4rem', width: '100%' }}>
                {/* Circulo Conector */}
                <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', width: '20px', height: '20px', backgroundColor: 'var(--primary)', borderRadius: '50%', border: '4px solid #0f172a', zIndex: 2 }}></div>
                
                <div style={{ width: '45%', backgroundColor: '#1e293b', padding: '2rem', borderRadius: 'var(--radius-lg)', textAlign: event.align === 'left' ? 'right' : 'left' }}>
                  <div style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '0.5rem', letterSpacing: '1px' }}>{event.phase}</div>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#fff' }}>{event.title}</h3>
                  <p style={{ color: '#94a3b8', fontSize: '1rem', lineHeight: '1.6', margin: 0 }}>{event.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Sección Nuestro Equipo */}
      <section className="container section-padding">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <p style={{ color: 'var(--primary)', fontWeight: '700', margin: '0 0 0.5rem 0', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px' }}>
            {language === 'en' ? 'Our Team' : 'Nuestro Equipo'}
          </p>
          <h2 className="title-section" style={{ margin: '0 0 1rem 0' }}>
            {language === 'en' ? 'The People Behind the Innovation' : 'Las Personas Detrás de la Innovación'}
          </h2>
          <p className="text-subtitle" style={{ maxWidth: '600px', margin: '0 auto' }}>
            {language === 'en' 
              ? 'A multidisciplinary team passionate about revolutionizing cycling.'
              : 'Un equipo multidisciplinar apasionado por revolucionar el ciclismo.'}
          </p>
        </div>

        <div className="grid-responsive-3">
          {(language === 'en' ? [
            { 
              icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>, 
              title: 'Management and Innovation', 
              desc: 'Visionaries who chart the company\'s course, anticipating the future needs of sustainable mobility and technological integration.' 
            },
            { 
              icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>, 
              title: 'Research and Development', 
              desc: 'An elite team of mechatronics engineers obsessed with perfecting every battery cell and every Brushless motor coil.' 
            },
            { 
              icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>, 
              title: 'Customer Service', 
              desc: 'Experts who understand bikes as much as you do. Always ready to guide you, solve doubts and ensure you never stop pedaling.' 
            }
          ] : [
            { 
              icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>, 
              title: 'Dirección e Innovación', 
              desc: 'Visionarios que trazan la ruta de la compañía, anticipando las necesidades futuras de la movilidad sostenible y la integración tecnológica.' 
            },
            { 
              icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>, 
              title: 'Investigación y Desarrollo', 
              desc: 'Un equipo élite de ingenieros mecatrónicos obsesionados con perfeccionar cada célula de la batería y cada bobina del motor Brushless.' 
            },
            { 
              icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>, 
              title: 'Atención al Cliente', 
              desc: 'Expertos que entienden de bicicletas tanto como tú. Siempre dispuestos a guiarte, solucionar dudas y asegurar que nunca dejes de pedalear.' 
            }
          ]).map((team, i) => (
            <div key={i} style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{ width: '80px', height: '80px', backgroundColor: '#f1f5f9', color: '#064e3b', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
                {team.icon}
              </div>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', color: '#0f172a' }}>{team.title}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: '1.6' }}>{team.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Llamada a la Acción Final (Banner Inferior Verde) */}
      <section className="section-padding" style={{ backgroundColor: '#064e3b', color: '#fff', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <h2 className="title-hero" style={{ marginBottom: '1.5rem' }}>
            {language === 'en' ? 'Join the Revolution' : 'Únete a la Revolución'}
          </h2>
          <p className="text-subtitle" style={{ marginBottom: '3rem', color: '#d1fae5' }}>
            {language === 'en' 
              ? 'Be part of this change. Discover how VeronMountain can take your routes to the next level.'
              : 'Sé parte de este cambio. Descubre cómo VeronMountain puede llevar tus rutas al siguiente nivel.'}
          </p>
          <div className="flex-responsive" style={{ justifyContent: 'center' }}>
            <Link href="/veron-mountain" className="btn-full-mobile" style={{ backgroundColor: '#fff', color: 'var(--primary)', padding: '1.2rem 3rem', fontSize: '1.2rem', fontWeight: 'bold', borderRadius: 'var(--radius-sm)', textDecoration: 'none', transition: 'transform 0.2s', boxShadow: '0 4px 14px rgba(57, 255, 20, 0.4)' }}>
              {language === 'en' ? 'View VeronMountain' : 'Ver VeronMountain'}
            </Link>
            <Link href="/veron-fold" className="btn-full-mobile" style={{ backgroundColor: '#fff', color: 'var(--primary)', padding: '1.2rem 3rem', fontSize: '1.2rem', fontWeight: 'bold', borderRadius: 'var(--radius-sm)', textDecoration: 'none', transition: 'transform 0.2s', boxShadow: '0 4px 14px rgba(57, 255, 20, 0.4)' }}>
              {language === 'en' ? 'View VeronFold' : 'Ver VeronFold'}
            </Link>
            <Link href="/contacto" className="btn-full-mobile" style={{ backgroundColor: 'transparent', border: '2px solid #fff', color: '#fff', padding: '1.2rem 3rem', fontSize: '1.2rem', fontWeight: 'bold', borderRadius: 'var(--radius-sm)', textDecoration: 'none', transition: 'background 0.2s' }}>
              {language === 'en' ? 'Contact Us' : 'Contáctanos'}
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
