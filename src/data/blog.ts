export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
  image: string;
  en?: {
    title: string;
    excerpt: string;
    content: string;
    date: string;
    category: string;
  };
}

export const blogPosts: BlogPost[] = [
  {
    "id": "1",
    "title": "Las 5 mejores rutas urbanas para probar tu e-bike",
    "excerpt": "Descubre los recorridos más espectaculares por la ciudad, diseñados especialmente para sacar el máximo partido a tu bicicleta eléctrica VERON...",
    "content": "Las ciudades se están transformando y las bicicletas eléctricas son las protagonistas. Aquí te presentamos las 5 mejores rutas urbanas para disfrutar de tu VERON:\n\n1. **Ruta del Río:** Un paseo llano y relajante perfecto para el atardecer.\n\n2. **Tour Histórico:** Sube las cuestas de los barrios antiguos sin sudar una gota gracias al motor Brushless.\n\n3. **Anillo Verde:** Ideal para probar la autonomía de tu batería en un recorrido largo pero seguro.\n\n4. **Ruta de los Parques:** Conecta los principales pulmones verdes de tu ciudad de forma sostenible.\n\n5. **El Mirador:** Atrévete a subir al punto más alto de la ciudad. Con tu VERON, las subidas son pan comido.\n\n¡Ponte el casco y sal a explorar!",
    "date": "24 Mayo 2026",
    "category": "Rutas",
    "image": "/images/blog-1.jpg",
    "en": {
      "title": "Top 5 Urban Routes to Test Your E-Bike",
      "excerpt": "Discover the most spectacular city routes, specially designed to get the most out of your VERON electric bike...",
      "content": "Cities are transforming and electric bikes are the protagonists. Here are the top 5 urban routes to enjoy your VERON:\n\n1. **River Route:** A flat and relaxing ride perfect for sunset.\n\n2. **Historical Tour:** Climb the hills of old neighborhoods without breaking a sweat thanks to the Brushless motor.\n\n3. **Green Ring:** Ideal for testing your battery's range on a long but safe route.\n\n4. **Parks Route:** Connect the main green lungs of your city sustainably.\n\n5. **The Viewpoint:** Dare to climb to the highest point in the city. With your VERON, climbs are a piece of cake.\n\nPut your helmet on and go explore!",
      "date": "May 24, 2026",
      "category": "Routes"
    }
  },
  {
    "id": "2",
    "title": "Guía de mantenimiento para baterías de litio",
    "excerpt": "Prolonga la vida útil de la batería de tu e-bike con estos sencillos consejos de mantenimiento que puedes aplicar desde hoy mismo...",
    "content": "La batería es el corazón de tu VERON. Sigue estos consejos para asegurar que dure muchos años en perfectas condiciones:\n\n- **Evita descargas completas:** Es mejor cargarla cuando esté al 20% que dejarla llegar a 0.\n\n- **Cuidado con las temperaturas extremas:** No dejes la bici al sol en verano ni a la intemperie en noches heladas.\n\n- **Usa siempre el cargador original:** Previene picos de tensión y daños irreparables.\n\n- **Almacenamiento a largo plazo:** Si no vas a usar la bici en semanas, guárdala con un 60% de carga.\n\nCuidar tu batería es cuidar tu inversión.",
    "date": "15 Mayo 2026",
    "category": "Mantenimiento",
    "image": "/images/blog-2.jpg",
    "en": {
      "title": "Lithium Battery Maintenance Guide",
      "excerpt": "Extend your e-bike battery's life with these simple maintenance tips you can apply starting today...",
      "content": "The battery is the heart of your VERON. Follow these tips to ensure it lasts for many years in perfect condition:\n\n- **Avoid full discharges:** It's better to charge it when it's at 20% than to let it reach 0.\n\n- **Beware of extreme temperatures:** Do not leave the bike in the summer sun or outside on freezing nights.\n\n- **Always use the original charger:** It prevents voltage spikes and irreparable damage.\n\n- **Long-term storage:** If you are not going to use the bike for weeks, store it with a 60% charge.\n\nTaking care of your battery is taking care of your investment.",
      "date": "May 15, 2026",
      "category": "Maintenance"
    }
  },
  {
    "id": "3",
    "title": "Por qué el motor central cambia las reglas del juego",
    "excerpt": "Analizamos las diferencias técnicas entre los motores de buje y los motores centrales, y por qué la Veron Mountain apuesta por la máxima precisión.",
    "content": "A la hora de elegir una bicicleta eléctrica de montaña, la ubicación del motor es crucial.\n\nEl **motor central**, como el que equipa la Veron Mountain, se sitúa en el eje de los pedales. Esto ofrece varias ventajas imbatibles:\n\n1. **Equilibrio:** Al bajar el centro de gravedad, la bici es mucho más estable en terrenos técnicos.\n\n2. **Sensor de par:** Entrega la potencia de forma proporcional a la fuerza que tú haces, dando una sensación de pedaleo hiperrealista.\n\n3. **Eficiencia:** Al aprovechar los cambios de marcha de la bici, el motor sufre menos en cuestas pronunciadas y ahorra batería.\n\nPara un uso urbano el motor de buje es suficiente, pero si quieres conquistar la montaña, el motor central es tu mejor aliado.",
    "date": "02 Mayo 2026",
    "category": "Tecnología",
    "image": "/images/blog-3.jpg",
    "en": {
      "title": "Why the Mid-Drive Motor is a Game Changer",
      "excerpt": "We analyze the technical differences between hub motors and mid-drive motors, and why the Veron Mountain goes for maximum precision.",
      "content": "When choosing an electric mountain bike, motor placement is crucial.\n\nThe **mid-drive motor**, like the one equipped on the Veron Mountain, is located at the pedal axis. This offers several unbeatable advantages:\n\n1. **Balance:** By lowering the center of gravity, the bike is much more stable on technical terrain.\n\n2. **Torque sensor:** Delivers power proportional to the force you apply, giving a hyper-realistic pedaling feel.\n\n3. **Efficiency:** By taking advantage of the bike's gears, the motor suffers less on steep climbs and saves battery.\n\nFor urban use, a hub motor is sufficient, but if you want to conquer the mountain, a mid-drive motor is your best ally.",
      "date": "May 02, 2026",
      "category": "Technology"
    }
  },
  {
    "id": "4",
    "title": "Beneficios de ir al trabajo en bicicleta eléctrica",
    "excerpt": "Mejora tu salud, ahorra dinero y reduce tu huella de carbono. Te contamos por qué hacer el cambio hoy mismo.",
    "content": "El 'commuting' o desplazamiento al trabajo está cambiando. Las e-bikes como la Veron Fold te permiten llegar a la oficina rápido, fresco y de buen humor.\n\nAhorrarás en gasolina, seguros y aparcamiento. Además, incorporarás ejercicio moderado a tu rutina diaria sin el estrés de llegar sudando a una reunión. \n\nNumerosos estudios afirman que las personas que van al trabajo en bicicleta tienen menores niveles de estrés y una mayor productividad durante la mañana. ¡Es el transporte del futuro!",
    "date": "28 Abril 2026",
    "category": "Estilo de Vida",
    "image": "/images/blog-4.png",
    "en": {
      "title": "Benefits of Commuting by Electric Bike",
      "excerpt": "Improve your health, save money, and reduce your carbon footprint. We tell you why to make the switch today.",
      "content": "Commuting to work is changing. E-bikes like the Veron Fold allow you to get to the office fast, fresh, and in a good mood.\n\nYou will save on gas, insurance, and parking. Plus, you will incorporate moderate exercise into your daily routine without the stress of arriving sweaty to a meeting.\n\nNumerous studies state that people who bike to work have lower stress levels and higher productivity during the morning. It's the transportation of the future!",
      "date": "April 28, 2026",
      "category": "Lifestyle"
    }
  },
  {
    "id": "5",
    "title": "Cómo limpiar tu e-bike sin dañar los componentes",
    "excerpt": "Lavar una bicicleta eléctrica requiere algunas precauciones extra. Aprende a dejarla impecable sin mojar los cables.",
    "content": "Nunca uses agua a presión. La fuerza del agua puede penetrar los sellos de los rodamientos y las conexiones eléctricas, causando fallos graves a largo plazo.\n\nUtiliza un cubo con agua tibia, jabón suave, esponjas y cepillos específicos para bicicletas.\n\nPresta especial atención a secar bien la zona de la batería y los contactos antes de volver a conectarla. Mantener la transmisión limpia y lubricada alargará enormemente la vida útil de tu e-bike.",
    "date": "20 Abril 2026",
    "category": "Mantenimiento",
    "image": "/images/blog-5.png",
    "en": {
      "title": "How to Clean Your E-Bike Without Damaging Components",
      "excerpt": "Washing an electric bike requires some extra precautions. Learn how to leave it spotless without getting the cables wet.",
      "content": "Never use pressurized water. The force of the water can penetrate bearing seals and electrical connections, causing serious long-term failures.\n\nUse a bucket with warm water, mild soap, sponges, and bike-specific brushes.\n\nPay special attention to drying the battery area and contacts thoroughly before reconnecting it. Keeping the drivetrain clean and lubricated will greatly extend the lifespan of your e-bike.",
      "date": "April 20, 2026",
      "category": "Maintenance"
    }
  },
  {
    "id": "6",
    "title": "Normativa actual para bicicletas eléctricas en la ciudad",
    "excerpt": "Conoce los límites de velocidad y por dónde puedes circular con tu e-bike legalmente en España.",
    "content": "Para que una e-bike sea considerada EPAC (bicicleta de pedaleo asistido) y no un ciclomotor, debe cumplir tres normas básicas:\n\n1. El motor solo debe asistir mientras se pedalea.\n2. La asistencia debe cortarse al alcanzar los 25 km/h.\n3. La potencia nominal del motor no puede superar los 250W.\n\nAl cumplir esto, no necesitas ni carnet, ni seguro obligatorio ni matrícula. Puedes circular por los carriles bici y calzadas como cualquier otra bicicleta tradicional.",
    "date": "12 Abril 2026",
    "category": "Legal",
    "image": "/images/blog-6.png",
    "en": {
      "title": "Current Regulations for Electric Bikes in the City",
      "excerpt": "Know the speed limits and where you can legally ride your e-bike in Spain.",
      "content": "For an e-bike to be considered an EPAC (pedal-assist bicycle) and not a moped, it must meet three basic rules:\n\n1. The motor must only assist while pedaling.\n2. Assistance must cut off upon reaching 25 km/h.\n3. The nominal power of the motor cannot exceed 250W.\n\nBy complying with this, you don't need a license, mandatory insurance, or a license plate. You can ride in bike lanes and on roads like any other traditional bicycle.",
      "date": "April 12, 2026",
      "category": "Legal"
    }
  },
  {
    "id": "7",
    "title": "Los mejores accesorios para tu bicicleta urbana",
    "excerpt": "Descubre qué complementos son imprescindibles para moverte por la ciudad con total seguridad y comodidad.",
    "content": "Equipar bien tu Veron Fold te hará la vida más fácil:\n\n- **Alforjas impermeables:** Perfectas para llevar el portátil o la compra sin sudar la espalda.\n- **Candado U-Lock:** Invierte al menos un 10% del valor de la bici en un buen sistema de seguridad.\n- **Casco inteligente:** Los modelos modernos incluyen luces LED e intermitentes integrados.\n- **Soporte para el móvil:** Imprescindible para usar el GPS en tus desplazamientos por la ciudad.",
    "date": "05 Abril 2026",
    "category": "Accesorios",
    "image": "/images/blog-7.png",
    "en": {
      "title": "The Best Accessories for Your Urban Bike",
      "excerpt": "Discover what accessories are essential for moving around the city with total safety and comfort.",
      "content": "Equipping your Veron Fold well will make your life easier:\n\n- **Waterproof panniers:** Perfect for carrying your laptop or groceries without sweating your back.\n- **U-Lock:** Invest at least 10% of the bike's value in a good security system.\n- **Smart helmet:** Modern models include integrated LED lights and turn signals.\n- **Phone mount:** Essential for using GPS on your city commutes.",
      "date": "April 05, 2026",
      "category": "Accessories"
    }
  },
  {
    "id": "8",
    "title": "Veron Mountain vs Veron Fold: ¿Cuál elegir?",
    "excerpt": "Comparamos nuestros dos modelos estrella para ayudarte a decidir cuál encaja mejor con tu ritmo de vida.",
    "content": "Si vives en un piso sin ascensor o necesitas combinar la bici con el tren, la **Veron Fold** es imbatible gracias a su plegado compacto y ligereza.\n\nEn cambio, si tu ruta diaria incluye caminos de tierra, grandes desniveles, o quieres usar la bici para escapadas a la montaña el fin de semana, la **Veron Mountain** con su motor central y suspensión te dará un rendimiento muy superior.\n\nAmbas tienen la misma calidad de construcción premium, solo tienes que decidir tu terreno.",
    "date": "28 Marzo 2026",
    "category": "Guías de Compra",
    "image": "/images/blog-8.png",
    "en": {
      "title": "Veron Mountain vs Veron Fold: Which to Choose?",
      "excerpt": "We compare our two flagship models to help you decide which one best fits your lifestyle.",
      "content": "If you live in an apartment without an elevator or need to combine your bike with the train, the **Veron Fold** is unbeatable thanks to its compact folding and lightness.\n\nOn the other hand, if your daily route includes dirt roads, steep slopes, or you want to use the bike for mountain getaways on the weekend, the **Veron Mountain** with its mid-drive motor and suspension will give you vastly superior performance.\n\nBoth have the same premium build quality; you just have to decide your terrain.",
      "date": "March 28, 2026",
      "category": "Buying Guides"
    }
  },
  {
    "id": "9",
    "title": "Entrenamiento cardiovascular con e-bikes",
    "excerpt": "Desmintiendo el mito: ir en bicicleta eléctrica sí es hacer deporte. Descubre cómo optimizar tu esfuerzo.",
    "content": "Existe la falsa creencia de que ir en e-bike es 'hacer trampa'. Nada más lejos de la realidad.\n\nCon una bicicleta eléctrica, tú eliges el nivel de asistencia. Puedes apagar el motor en llano y encenderlo en las subidas para mantener tus pulsaciones en una zona aeróbica (quema de grasas) sin llegar a la extenuación.\n\nAdemás, los estudios demuestran que, al ser menos agotador, los usuarios de e-bikes tienden a usar la bici muchos más días a la semana, acumulando un volumen total de ejercicio mayor.",
    "date": "15 Marzo 2026",
    "category": "Salud",
    "image": "/images/blog-9.png",
    "en": {
      "title": "Cardiovascular Training with E-Bikes",
      "excerpt": "Debunking the myth: riding an electric bike is indeed working out. Discover how to optimize your effort.",
      "content": "There is a false belief that riding an e-bike is 'cheating'. Nothing could be further from the truth.\n\nWith an electric bike, you choose the level of assistance. You can turn off the motor on flats and turn it on for climbs to keep your heart rate in an aerobic zone (fat burning) without reaching exhaustion.\n\nFurthermore, studies show that because it's less exhausting, e-bike users tend to use their bikes many more days a week, accumulating a greater total volume of exercise.",
      "date": "March 15, 2026",
      "category": "Health"
    }
  },
  {
    "id": "10",
    "title": "El futuro de las baterías de estado sólido",
    "excerpt": "Hablamos sobre la próxima gran revolución tecnológica que cambiará el alcance y peso de las bicicletas eléctricas.",
    "content": "Las baterías de iones de litio dominan el mercado actual, pero la industria se prepara para el siguiente gran salto: el electrolito sólido.\n\nLas baterías de estado sólido prometen mayor densidad de energía (más autonomía en menos espacio), son a prueba de incendios (mucho más seguras) y apenas se degradan con el paso de los ciclos de carga.\n\nAunque aún están en fase de desarrollo, en VERON seguimos de cerca esta tecnología para implementarla en el futuro.",
    "date": "02 Marzo 2026",
    "category": "Innovación",
    "image": "/images/blog-10.png",
    "en": {
      "title": "The Future of Solid-State Batteries",
      "excerpt": "We talk about the next great technological revolution that will change the range and weight of electric bikes.",
      "content": "Lithium-ion batteries dominate the current market, but the industry is preparing for the next big leap: the solid electrolyte.\n\nSolid-state batteries promise greater energy density (more range in less space), are fireproof (much safer), and barely degrade over charge cycles.\n\nAlthough they are still in the development phase, at VERON we closely follow this technology to implement it in the future.",
      "date": "March 02, 2026",
      "category": "Innovation"
    }
  },
  {
    "id": "11",
    "title": "Prepara tu e-bike para el invierno",
    "excerpt": "El frío y la lluvia no tienen por qué detenerte. Consejos para circular seguro y abrigado en los meses más duros.",
    "content": "El invierno es duro, pero con el equipo adecuado, disfrutarás de la ciudad sin aglomeraciones.\n\n- **Neumáticos:** Baja ligeramente la presión para aumentar la superficie de contacto en suelos mojados.\n- **Batería:** El frío extremo reduce temporalmente la autonomía. No la dejes durmiendo en la calle; súbela a casa.\n- **Equipamiento:** Capas cortavientos, guantes térmicos impermeables y ropa reflectante, ya que oscurece antes.",
    "date": "20 Febrero 2026",
    "category": "Consejos",
    "image": "/images/blog-11.png",
    "en": {
      "title": "Prepare Your E-Bike for Winter",
      "excerpt": "Cold and rain don't have to stop you. Tips for riding safely and warmly in the harshest months.",
      "content": "Winter is tough, but with the right gear, you will enjoy the city without the crowds.\n\n- **Tires:** Slightly lower the pressure to increase the contact patch on wet surfaces.\n- **Battery:** Extreme cold temporarily reduces range. Don't leave it sleeping on the street; bring it inside.\n- **Gear:** Windproof layers, waterproof thermal gloves, and reflective clothing, as it gets dark earlier.",
      "date": "February 20, 2026",
      "category": "Tips"
    }
  },
  {
    "id": "12",
    "title": "Cicloturismo en e-bike: Una nueva forma de viajar",
    "excerpt": "Descubre cómo las bicicletas eléctricas están abriendo las puertas a las vacaciones sobre dos ruedas para todas las edades.",
    "content": "Hacer el Camino de Santiago o recorrer los Alpes en bici ya no es solo para deportistas de élite. Las e-bikes igualan el estado físico.\n\nPuedes viajar en familia o con amigos y que nadie se quede atrás. El motor te ayuda con el peso extra de las alforjas en las subidas.\n\nEl único desafío es planificar las etapas para asegurar un enchufe durante la parada a comer o al final del día. El cicloturismo eléctrico ha llegado para quedarse.",
    "date": "05 Febrero 2026",
    "category": "Estilo de Vida",
    "image": "/images/blog-12.png",
    "en": {
      "title": "E-Bike Touring: A New Way to Travel",
      "excerpt": "Discover how electric bikes are opening the doors to two-wheeled vacations for all ages.",
      "content": "Doing the Camino de Santiago or crossing the Alps by bike is no longer just for elite athletes. E-bikes equalize physical fitness.\n\nYou can travel with family or friends and no one gets left behind. The motor helps you with the extra weight of the panniers on the climbs.\n\nThe only challenge is planning the stages to ensure an outlet during the lunch stop or at the end of the day. Electric bicycle touring is here to stay.",
      "date": "February 05, 2026",
      "category": "Lifestyle"
    }
  }
];
