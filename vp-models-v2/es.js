/* VPmodels — EN / ES switch.
   Loads before script.js. In Spanish mode it translates the page text before the
   main script runs, then keeps translating anything the main script adds later. */
(() => {
  'use strict';
  const KEY = 'vp_lang';
  const q = new URLSearchParams(location.search).get('lang');
  try { if (q === 'es' || q === 'en') localStorage.setItem(KEY, q); } catch (e) {}
  let lang = 'en';
  try { lang = localStorage.getItem(KEY) || 'en'; } catch (e) {}
  if (q === 'es' || q === 'en') lang = q;

  /* ---------- Toggle ---------- */
  const css = document.createElement('style');
  css.textContent = `.lang{display:inline-flex;align-items:center;gap:2px;padding:3px;border-radius:999px;border:1px solid currentColor;border-color:color-mix(in srgb,currentColor 25%,transparent);font:600 11.5px/1 inherit;font-family:inherit;letter-spacing:.04em;color:inherit;background:transparent;flex:none}
.lang a{padding:7px 9px;border-radius:999px;text-decoration:none;color:inherit;opacity:.55;transition:opacity .3s,background .3s}
.lang a:hover{opacity:1}
.lang a.is-on{opacity:1;background:color-mix(in srgb,currentColor 14%,transparent)}
html[lang=es] .logo__sub{white-space:nowrap}
@media (max-width:640px){html[lang=es] .logo__sub{letter-spacing:.22em}.lang{padding:2px}.lang a{padding:7px 8px;font-size:11px}.lang a.is-on{display:none}}`;
  document.head.appendChild(css);
  const toggle = document.createElement('div');
  toggle.className = 'lang';
  toggle.setAttribute('role', 'group');
  toggle.setAttribute('aria-label', lang === 'es' ? 'Idioma' : 'Language');
  toggle.innerHTML = `<a href="?lang=en" lang="en" class="${lang === 'en' ? 'is-on' : ''}">EN</a><a href="?lang=es" lang="es" class="${lang === 'es' ? 'is-on' : ''}">ES</a>`;
  toggle.addEventListener('click', e => {
    const a = e.target.closest('a'); if (!a) return;
    e.preventDefault(); e.stopPropagation();
    const to = a.getAttribute('lang'); if (to === lang) return;
    try { localStorage.setItem(KEY, to); sessionStorage.setItem('vp_lang_y', String(scrollY)); sessionStorage.setItem('vp_seen', '1'); } catch (err) {}
    const u = new URL(location.href); u.searchParams.set('lang', to); u.hash = '';
    location.href = u.toString();
  }, true);
  const cta = document.querySelector('.hdr__cta');
  if (cta) cta.prepend(toggle);
  // keep scroll position after switching
  try {
    const y = sessionStorage.getItem('vp_lang_y');
    if (y !== null) { sessionStorage.removeItem('vp_lang_y'); addEventListener('load', () => setTimeout(() => scrollTo(0, +y), 60)); }
  } catch (e) {}

  if (lang !== 'es') return;
  document.documentElement.lang = 'es';

  /* ---------- Dictionary (exact lines) ---------- */
  const D = {
    'Skip to content': 'Saltar al contenido',
    'Model Agency': 'Agencia de Modelos',
    'Models': 'Modelos', 'Services': 'Servicios', 'About': 'Nosotros', 'FAQ': 'Preguntas', 'Contact': 'Contacto',
    'Shortlist': 'Mi lista', 'Book Talent': 'Reservar Talento', 'Book Talent →': 'Reservar Talento →',
    'Now casting for Q1 2027 · San Salvador': 'Casting abierto para Q1 2027 · San Salvador',
    'More than': 'Más que', 'More': 'Más', 'than': 'que', 'models.': 'modelos.', 'We create': 'Creamos', 'We': 'Creamos', 'create': '', 'brand impact.': 'impacto de marca.',
    'Book camera-ready talent for shoots, commercials, events & livestreams — with the social reach to put your brand in front of thousands.': 'Reserva talento listo para cámara para sesiones, comerciales, eventos y livestreams — con el alcance en redes para poner tu marca frente a miles de personas.',
    'Book camera-ready talent for photo shoots, commercials, events and livestreams in El Salvador — with the social reach to put your brand in front of thousands.': 'Reserva talento listo para cámara para sesiones de fotos, comerciales, eventos y livestreams en El Salvador — con el alcance en redes para poner tu marca frente a miles de personas.',
    'Explore the Board': 'Ver el Board',
    'free quote': 'cotización gratis', 'departments covered': 'departamentos cubiertos', 'bilingual team': 'equipo bilingüe',
    '12 models': '12 modelos', 'available this week': 'disponibles esta semana', '12 models available this week': '12 modelos disponibles esta semana',
    'Want to model?': '¿Quieres ser modelo?', 'Apply in 2 min': 'Aplica en 2 min',
    'Photo Shoots': 'Sesiones de Fotos', 'Commercials': 'Comerciales', 'Trade Shows': 'Ferias', 'Edecanes': 'Edecanes', 'Livestreams': 'Livestreams', 'Catalog': 'Catálogo', 'Brand Activations': 'Activaciones de Marca',
    '( Who we are )': '( Quiénes somos )',
    'We connect brands with talent': 'Conectamos marcas con talento',
    'that brings more than a face — personality, confidence and a real': 'que aporta más que una cara — personalidad, seguridad y una comunidad',
    'social following that turns every campaign into a': 'real en redes que convierte cada campaña en una',
    'lasting impression.': 'impresión duradera.',
    'Campaigns & events delivered': 'Campañas y eventos realizados', 'Professional models on our board': 'Modelos profesionales en nuestro board',
    'Combined social media reach': 'Alcance combinado en redes', 'Average rating from 60+ brands': 'Calificación promedio de 60+ marcas',
    'Trusted by': 'Confían en nosotros',
    '( The Board ·': '( El Board ·', 'of 40+ )': 'de 40+ )', 'Meet the': 'Conoce los', 'faces': 'rostros',
    'Tap': 'Toca', 'to build your shortlist — request everyone in one go.': 'para armar tu lista — solicita a todos de una vez.',
    'All': 'Todos', 'Women': 'Mujeres', 'Men': 'Hombres', 'Photo': 'Foto', 'Events': 'Eventos', 'Live': 'En vivo',
    'Available': 'Disponible', 'Available now': 'Disponible ahora', 'Height': 'Estatura', 'height': 'estatura', 'Based': 'Ciudad', 'Based in': 'Ciudad', 'Followers': 'Seguidores', 'followers': 'seguidores',
    'Most booked': 'Más reservada', '★ Most booked': '★ Más reservada', '+ Shortlist': '+ A mi lista', 'Saved': 'Guardada', 'Remove': 'Quitar', 'Add': 'Agregar', 'Added ✓': 'Agregado ✓', 'View': 'Ver',
    'View all 40+ models →': 'Ver los 40+ modelos →', 'Not sure who fits?': '¿No sabes quién encaja?', 'Send your brief': 'Envíanos tu brief', "— we'll cast it for you, free.": '— hacemos el casting por ti, gratis.',
    '( Behind the campaign )': '( Detrás de la campaña )', 'From casting call': 'Del casting', 'to': 'al', 'final frame.': 'cuadro final.', 'Plan my shoot →': 'Planear mi sesión →',
    '( Services )': '( Servicios )', 'Talent for every': 'Talento para cada', 'moment': 'momento', 'your brand shows up.': 'en que aparece tu marca.', 'Talent for every moment': 'Talento para cada momento',
    'One agency for the shoot, the launch and the livestream — same reliable team, one invoice.': 'Una agencia para la sesión, el lanzamiento y el livestream — el mismo equipo confiable, una sola factura.',
    'Scroll': 'Desliza',
    'Photo shoots': 'Sesiones de fotos', 'commercials': 'comerciales', '& commercials': 'y comerciales',
    'Professional models for commercials, music videos, ad campaigns, fashion editorials, product promotions and branded content.': 'Modelos profesionales para comerciales, videos musicales, campañas publicitarias, editoriales de moda, promociones de producto y contenido de marca.',
    'Professional models for commercials, music videos, advertising campaigns, fashion editorials, product promotions and branded content.': 'Modelos profesionales para comerciales, videos musicales, campañas publicitarias, editoriales de moda, promociones de producto y contenido de marca.',
    'Catalog & e-commerce': 'Catálogo y e-commerce', 'TV & digital ads': 'Anuncios de TV y digitales', 'Editorial': 'Editorial', 'Editorial & lookbooks': 'Editoriales y lookbooks',
    'Quote a shoot': 'Cotizar una sesión', 'Get a shoot quote': 'Cotizar una sesión',
    'Public events': 'Eventos públicos', 'activations': 'activaciones', '& activations': 'y activaciones',
    'Make your next event stand out. Promo models and edecanes for trade shows, conventions, launches, store openings and special appearances.': 'Haz que tu próximo evento destaque. Modelos promocionales y edecanes para ferias, convenciones, lanzamientos, aperturas de tienda y apariciones especiales.',
    'Make your next event stand out. Promo models and edecanes for trade shows, conventions, product launches, store openings and special appearances.': 'Haz que tu próximo evento destaque. Modelos promocionales y edecanes para ferias, convenciones, lanzamientos de producto, aperturas de tienda y apariciones especiales.',
    'Trade shows & expos': 'Ferias y expos', 'Launches': 'Lanzamientos', 'Launches & openings': 'Lanzamientos y aperturas', 'Edecanes / hostesses': 'Edecanes / anfitrionas',
    'Quote an event': 'Cotizar un evento', 'Get an event quote': 'Cotizar un evento',
    'online events': 'eventos en línea', '& online events': 'y eventos en línea',
    'Take your online presence to the next level with on-camera hosts for live shopping, virtual events, product demos and social campaigns.': 'Lleva tu presencia en línea al siguiente nivel con presentadores para live shopping, eventos virtuales, demos de producto y campañas en redes.',
    'Take your online presence to the next level with on-camera talent for live shopping, virtual events, product demos and social media campaigns.': 'Lleva tu presencia en línea al siguiente nivel con talento frente a cámara para live shopping, eventos virtuales, demos de producto y campañas en redes.',
    'Live shopping': 'Live shopping', 'Influencer campaigns': 'Campañas con influencers', 'UGC content': 'Contenido UGC', 'UGC & social content': 'UGC y contenido para redes',
    'Quote a livestream': 'Cotizar un livestream', 'Get a livestream quote': 'Cotizar un livestream',
    "Three ways to put our talent to work. Pick one and we'll pre-fill your quote.": 'Tres formas de trabajar con nuestro talento. Elige una y prellenamos tu cotización.',
    'Most requested': 'El más solicitado', '62% of our bookings': '62% de nuestras reservas', '120+ events staffed': '120+ eventos atendidos', 'Teams of 2 to 30 models': 'Equipos de 2 a 30 modelos',
    '2.3× live-shop sales': '2.3× ventas en live shopping', 'vs. brand-only streams': 'vs. transmisiones solo de marca',
    '( How booking works )': '( Cómo reservar )', 'Brief to booked in': 'Del brief a la reserva en', 'three steps.': 'tres pasos.',
    'How it works': 'Cómo funciona', 'Booked in': 'Reserva en', 'three': 'tres', 'simple steps.': 'pasos simples.',
    'Start my free quote →': 'Iniciar mi cotización gratis →', 'Start my free quote': 'Iniciar mi cotización gratis',
    'Share your brief': 'Comparte tu brief',
    'Date, location and the type of project. It takes about 60 seconds.': 'Fecha, lugar y tipo de proyecto. Toma unos 60 segundos.',
    'Date, location and project type. About 60 seconds.': 'Fecha, lugar y tipo de proyecto. Unos 60 segundos.',
    'Free · no commitment': 'Gratis · sin compromiso',
    'Get your shortlist & quote': 'Recibe tu lista y cotización', 'Get shortlist & quote': 'Recibe lista y cotización',
    'Hand-picked talent with confirmed availability and one clear, all-in price.': 'Talento seleccionado con disponibilidad confirmada y un precio claro y todo incluido.',
    'Hand-picked, available talent and one clear all-in price.': 'Talento seleccionado y disponible, con un precio claro todo incluido.',
    'Within 24 hours': 'En menos de 24 horas', 'Confirm & shine': 'Confirma y brilla',
    'We handle call times, wardrobe and on-site coordination. You focus on the result.': 'Nos encargamos de horarios, vestuario y coordinación en sitio. Tú te enfocas en el resultado.',
    'We coordinate call times, wardrobe and on-site logistics.': 'Coordinamos horarios, vestuario y logística en sitio.',
    'Dedicated coordinator': 'Coordinador dedicado', 'dedicated coordinator': 'coordinador dedicado',
    '( What brands say )': '( Lo que dicen las marcas )', '/ 5 · 60+ bookings': '/ 5 · 60+ reservas',
    '“The live-shopping host VPmodels sent us': '“La presentadora de live shopping que nos envió VPmodels', 'doubled our usual sales': 'duplicó nuestras ventas habituales',
    'during the stream — and she shared it with her own followers too.”': 'durante la transmisión — y además lo compartió con sus seguidores.”',
    'E-commerce Director · Fashion retailer': 'Directora de E-commerce · Tienda de moda',
    "“Six models for our expo stand on two days' notice. All arrived early, knew the product and": '“Seis modelos para nuestro stand con dos días de aviso. Todas llegaron temprano, conocían el producto y',
    'drew a crowd all weekend.': 'atrajeron público todo el fin de semana.',
    'Marketing Lead · Beverage brand': 'Líder de Marketing · Marca de bebidas',
    '“Fast quote, easy on WhatsApp, and the talent looked exactly like their photos. Our catalog shoot': '“Cotización rápida, fácil por WhatsApp, y el talento se veía igual que en sus fotos. Nuestra sesión de catálogo',
    'wrapped ahead of schedule.': 'terminó antes de lo previsto.',
    'Creative Producer · Ad agency': 'Productor Creativo · Agencia de publicidad',
    'YOUR BRAND · OUR TALENT · A LASTING IMPRESSION ·': 'TU MARCA · NUESTRO TALENTO · UNA IMPRESIÓN DURADERA ·',
    '( About VPmodels )': '( Sobre VPmodels )', 'Great talent goes': 'El gran talento va', 'beyond appearance.': 'más allá de la apariencia.', 'beyond appearance': 'más allá de la apariencia',
    'An established talent agency in El Salvador representing a diverse range of talented, versatile and charismatic people. We match brands with the right talent to elevate their image, strengthen their identity and stand out in a competitive market.': 'Una agencia de talento establecida en El Salvador que representa a personas talentosas, versátiles y carismáticas. Unimos a las marcas con el talento adecuado para elevar su imagen, fortalecer su identidad y destacar en un mercado competitivo.',
    'An established talent agency in El Salvador. We believe great talent goes': 'Una agencia de talento establecida en El Salvador. Creemos que el gran talento va',
    '— our models bring': '— nuestros modelos aportan',
    'personality, confidence and a real social following that helps brands': 'personalidad, seguridad y una comunidad real en redes que ayuda a las marcas a',
    'connect with their audience.': 'conectar con su audiencia.',
    'Built-in social reach': 'Alcance en redes incluido', 'Our models bring real audiences that extend your campaign.': 'Nuestros modelos tienen audiencias reales que amplían tu campaña.', 'Real audiences that extend your campaign.': 'Audiencias reales que amplían tu campaña.',
    'Vetted & punctual': 'Verificados y puntuales', 'Every model is interviewed, trained and reviewed after each booking.': 'Cada modelo es entrevistado, capacitado y evaluado después de cada reserva.', 'Interviewed, trained and reviewed after every booking.': 'Entrevistados, capacitados y evaluados después de cada reserva.',
    'Nationwide coverage': 'Cobertura nacional', 'Talent in all 14 departments of El Salvador.': 'Talento en los 14 departamentos de El Salvador.',
    'One point of contact': 'Un solo contacto', 'A coordinator handles call times, wardrobe and logistics.': 'Un coordinador se encarga de horarios, vestuario y logística.', 'A coordinator handles call times and logistics.': 'Un coordinador se encarga de horarios y logística.',
    '( For models )': '( Para modelos )', 'Únete · For models': 'Únete · Para modelos',
    "We're always scouting new faces for photography, events, catalog and advertising across El Salvador. No experience needed — we train you.": 'Siempre buscamos nuevos rostros para fotografía, eventos, catálogo y publicidad en todo El Salvador. No necesitas experiencia — nosotros te capacitamos.',
    '18 years or older': '18 años o más', '3 recent photos — face, full body front & profile': '3 fotos recientes — rostro, cuerpo completo de frente y de perfil',
    'Paid job offers sent straight to your WhatsApp': 'Ofertas de trabajo pagado directo a tu WhatsApp', 'Paid job offers sent to your WhatsApp': 'Ofertas de trabajo pagado a tu WhatsApp',
    '320+ applications': '320+ solicitudes', 'this year · castings every month': 'este año · castings cada mes', 'applications this year': 'solicitudes este año', 'New castings every month': 'Nuevos castings cada mes',
    '( Book talent )': '( Reservar talento )', 'Book talent': 'Reservar talento', "Let's cast your": 'Hagamos el casting de tu', 'next project.': 'próximo proyecto.',
    "Tell us what you need. You'll get a tailored shortlist and one all-in quote within 24 hours — no commitment, no hidden fees.": 'Cuéntanos qué necesitas. Recibirás una lista a tu medida y una cotización todo incluido en menos de 24 horas — sin compromiso ni costos ocultos.',
    "Tell us what you need. We'll send a tailored shortlist and one all-in price within 24 hours — no commitment, no hidden fees.": 'Cuéntanos qué necesitas. Te enviamos una lista a tu medida y un precio todo incluido en menos de 24 horas — sin compromiso ni costos ocultos.',
    'Get your free quote in': 'Recibe tu cotización gratis en', '3 quick steps.': '3 pasos rápidos.',
    'quote turnaround': 'para cotizar', 'to request': 'por solicitar', 'quote': 'cotización', 'coordinator': 'coordinador',
    'Chat on WhatsApp': 'Escríbenos por WhatsApp', 'Prefer WhatsApp? Chat now': '¿Prefieres WhatsApp? Escríbenos',
    'Your shortlist': 'Tu lista', 'No models yet —': 'Aún no hay modelos —', 'browse talent': 'ver talento', 'or let us choose for you.': 'o deja que elijamos por ti.',
    'What do you need? *': '¿Qué necesitas? *', 'What do you need?': '¿Qué necesitas?',
    'Photo shoot': 'Sesión de fotos', 'Event / expo': 'Evento / expo', 'Livestream': 'Livestream', 'Not sure yet': 'Aún no sé',
    'Ads, catalog, editorial': 'Anuncios, catálogo, editorial', 'Promo models, edecanes': 'Modelos promo, edecanes', 'Hosts, live shopping': 'Presentadores, live shopping', "We'll recommend": 'Te recomendamos',
    'Project': 'Proyecto', 'Details': 'Detalles', 'Tell us the details': 'Cuéntanos los detalles', 'Location': 'Lugar',
    'Date *': 'Fecha *', 'How many models?': '¿Cuántos modelos?', 'Name *': 'Nombre *', 'Company': 'Empresa', 'Email *': 'Correo *', 'WhatsApp / phone': 'WhatsApp / teléfono',
    'Anything else?': '¿Algo más?', '(optional)': '(opcional)', 'Anything else? (optional)': '¿Algo más? (opcional)',
    'Continue': 'Continuar', 'Where should we send your quote?': '¿A dónde te enviamos la cotización?',
    'Get My Free Quote →': 'Recibir Mi Cotización Gratis →', 'Get My Free Quote': 'Recibir Mi Cotización Gratis',
    '⏱ Reply within 24h · 🔒 Your details are never shared': '⏱ Respuesta en 24h · 🔒 Nunca compartimos tus datos',
    'Request received.': 'Solicitud recibida.', 'A VPmodels coordinator will send your shortlist and quote within 24 hours.': 'Un coordinador de VPmodels te enviará tu lista y cotización en menos de 24 horas.',
    '( FAQ )': '( Preguntas )', 'Questions,': 'Preguntas,', 'answered.': 'respondidas.', 'Good': 'Buenas', 'questions.': 'preguntas.',
    'For brands': 'Para marcas', 'For models': 'Para modelos', 'Still unsure?': '¿Aún tienes dudas?', 'Ask us anything →': 'Pregúntanos lo que quieras →',
    'How much does it cost to book a model?': '¿Cuánto cuesta reservar un modelo?',
    "Rates depend on the type of project, hours and usage rights. Send your brief and you'll get a clear, all-in quote within 24 hours — requesting one is free.": 'Las tarifas dependen del tipo de proyecto, las horas y los derechos de uso. Envía tu brief y recibirás una cotización clara y todo incluido en menos de 24 horas — solicitarla es gratis.',
    'How far in advance should I book?': '¿Con cuánta anticipación debo reservar?',
    'We recommend 1–2 weeks for shoots and events, but we regularly fill last-minute bookings within 48 hours depending on availability.': 'Recomendamos 1–2 semanas para sesiones y eventos, pero con frecuencia cubrimos reservas de último minuto en 48 horas según disponibilidad.',
    'Do you have talent outside San Salvador?': '¿Tienen talento fuera de San Salvador?',
    'Yes — models in all 14 departments of El Salvador, and we travel for larger productions.': 'Sí — modelos en los 14 departamentos de El Salvador, y viajamos para producciones grandes.',
    'Can the models promote my brand on social media?': '¿Los modelos pueden promocionar mi marca en redes?',
    'Many of our models have engaged followings. Posts and stories can be added to any booking.': 'Muchos de nuestros modelos tienen comunidades activas. Puedes agregar posts e historias a cualquier reserva.',
    'Can I see comp cards before booking?': '¿Puedo ver las comp cards antes de reservar?',
    'Of course. Every model has a full gallery, and we send comp cards with measurements along with your shortlist.': 'Claro. Cada modelo tiene una galería completa, y enviamos comp cards con medidas junto con tu lista.',
    'Of course. Tap "Quick view" on any model, and we send full comp cards with your shortlist.': 'Claro. Toca "Vista rápida" en cualquier modelo, y te enviamos las comp cards completas con tu lista.',
    'Do you handle wardrobe and hair & makeup?': '¿Se encargan de vestuario, peinado y maquillaje?',
    'Yes — hair & makeup artists and an on-site coordinator can be added to any booking.': 'Sí — puedes agregar maquillistas, estilistas y un coordinador en sitio a cualquier reserva.',
    'Do I need experience to apply?': '¿Necesito experiencia para aplicar?',
    'No. We look for attitude, reliability and presence — and we train new faces before their first booking.': 'No. Buscamos actitud, responsabilidad y presencia — y capacitamos a los nuevos rostros antes de su primera reserva.',
    'Does it cost anything to join?': '¿Cuesta algo unirse?', 'No. Applying to VPmodels is completely free.': 'No. Aplicar a VPmodels es completamente gratis.',
    'What photos should I send?': '¿Qué fotos debo enviar?',
    'At least three recent, natural photos: face, full body from the front and full body in profile. No heavy filters.': 'Al menos tres fotos recientes y naturales: rostro, cuerpo completo de frente y cuerpo completo de perfil. Sin filtros fuertes.',
    'How will I hear back?': '¿Cómo me contactarán?', "If your profile matches, we'll contact you on WhatsApp within 3–5 business days.": 'Si tu perfil encaja, te escribiremos por WhatsApp en 3–5 días hábiles.',
    'Ready to make your brand': '¿Listo para hacer tu marca', 'unforgettable?': 'inolvidable?', 'Become a Model': 'Ser Modelo',
    'Free quote within 24 hours. No commitment.': 'Cotización gratis en menos de 24 horas. Sin compromiso.',
    'Quick Links': 'Enlaces', 'Home': 'Inicio', 'Contact Us': 'Contáctanos', 'For Models': 'Para Modelos', 'Model Requirements': 'Requisitos para Modelos', 'Follow Us': 'Síguenos',
    '© 2026 VPmodels. All rights reserved.': '© 2026 VPmodels. Todos los derechos reservados.',
    'Your Brand. Our Talent. A Lasting Impression.': 'Tu Marca. Nuestro Talento. Una Impresión Duradera.',
    'Professional talent for brands, events and livestreams across El Salvador.': 'Talento profesional para marcas, eventos y livestreams en todo El Salvador.',
    '( Your casting )': '( Tu casting )', 'Your casting': 'Tu casting', 'to unlock a': 'para desbloquear un', 'free on-site coordinator': 'coordinador en sitio gratis',
    '✦ Unlocked: a': '✦ Desbloqueado: un', 'for this booking': 'para esta reserva', 'Unlocked:': 'Desbloqueado:', 'free on-site coordinator 🎉': 'coordinador en sitio gratis 🎉',
    'models for a': 'modelos más para un', 'model for a': 'modelo más para un',
    'Start your cast': 'Arma tu casting', 'Tap the heart on any model to add them here.': 'Toca el corazón en cualquier modelo para agregarlo aquí.',
    'Build your cast': 'Arma tu casting', 'Tap ♥ on any model to add them here.': 'Toca ♥ en cualquier modelo para agregarlo aquí.',
    'Popular right now': 'Populares ahora', 'Often booked together': 'Suelen reservarse juntos', 'Most booked this month': 'Los más reservados del mes',
    'Complete your booking': 'Completa tu reserva',
    'Hair & makeup artist': 'Peinado y maquillaje', 'Camera-ready looks on set': 'Looks listos para cámara en set',
    'Photographer + retouching': 'Fotógrafo + retoque', 'Edited images in 72h': 'Imágenes editadas en 72h',
    'Social media posts': 'Publicaciones en redes', 'Models share your brand with their followers': 'Los modelos comparten tu marca con sus seguidores', 'Models share with their followers': 'Los modelos lo comparten con sus seguidores',
    'On-site coordinator': 'Coordinador en sitio', 'Call times, wardrobe & logistics': 'Horarios, vestuario y logística',
    'Request availability →': 'Consultar disponibilidad →', 'Request availability': 'Consultar disponibilidad',
    'or send this shortlist on WhatsApp': 'o envía esta lista por WhatsApp',
    'Free to request · No commitment · Reply within 24h': 'Gratis · Sin compromiso · Respuesta en 24h',
    'Add-on service': 'Servicio adicional',
    // v2 specific
    'from 60+ brands': 'de 60+ marcas', 'Free quote in': 'Cotización gratis en', 'departments': 'departamentos', 'reply': 'respuesta',
    'Browse models': 'Ver modelos', 'Comp card': 'Comp card', '♥ Shortlist': '♥ A mi lista', '♥ Shortlisted': '♥ En mi lista',
    'Why brands choose VPmodels': 'Por qué las marcas eligen VPmodels', 'An agency that': 'Una agencia que', 'delivers': 'cumple', '— on set, on stage and online.': '— en el set, en el escenario y en línea.',
    '● Behind the campaign': '● Detrás de la campaña', 'From casting call to': 'Del casting al',
    'Campaigns & events': 'Campañas y eventos', 'delivered for brands, agencies and event organisers.': 'realizados para marcas, agencias y organizadores de eventos.',
    'Combined social reach': 'Alcance combinado en redes',
    '“Talent looked exactly like their photos — our shoot wrapped early.”': '“El talento se veía igual que en sus fotos — nuestra sesión terminó antes.”',
    'to receive your shortlist and all-in quote.': 'para recibir tu lista y cotización todo incluido.',
    'Talent in all': 'Talento en los', '14 departments': '14 departamentos',
    'The talent ·': 'El talento ·', 'of 40+': 'de 40+', 'Find your': 'Encuentra tu', 'perfect': 'rostro', 'face.': 'perfecto.',
    'Quick view': 'Vista rápida', 'to shortlist, or': 'para tu lista, o', 'for the comp card.': 'para ver la comp card.', "Not sure? We'll cast it for you →": '¿No sabes? Hacemos el casting por ti →',
    'Loved by brands': 'Las marcas nos aman', 'Your brand. Our talent.': 'Tu marca. Nuestro talento.', 'A lasting impression.': 'Una impresión duradera.',
    '“We booked six promo models for our expo stand.': '“Reservamos seis modelos promocionales para nuestro stand.', 'Punctual, polished and great with customers.': 'Puntuales, impecables y excelentes con los clientes.',
    'Marketing Manager · Retail brand': 'Gerente de Marketing · Marca de retail',
    '“Talent looked exactly like their photos —': '“El talento se veía igual que en sus fotos —', 'our shoot wrapped two hours early.': 'nuestra sesión terminó dos horas antes.',
    'Creative Director · Agency': 'Director Creativo · Agencia',
    '“Their livestream host': '“Su presentadora de livestream', 'doubled our live-shopping sales': 'duplicó nuestras ventas en live shopping', 'compared to the month before.”': 'comparado con el mes anterior.”',
    'E-commerce Lead · Beauty brand': 'Líder de E-commerce · Marca de belleza',
    '“Quote in less than a day and': '“Cotización en menos de un día y', 'one coordinator for everything.': 'un coordinador para todo.', 'Effortless.”': 'Sin complicaciones.”',
    'Event Producer': 'Productor de Eventos',
    '“The models shared our launch with their followers —': '“Los modelos compartieron nuestro lanzamiento con sus seguidores —', '18K extra views': '18K vistas extra', 'on day one.”': 'el primer día.”',
    'Brand Manager · Beverages': 'Brand Manager · Bebidas',
    '“Professional from casting to wrap.': '“Profesionales del casting al cierre.', 'We now book VPmodels for every campaign.': 'Ahora reservamos con VPmodels para cada campaña.',
    'Producer · Production house': 'Productor · Casa productora',
    '“Last-minute request on a Thursday,': '“Solicitud de último minuto un jueves,', 'three edecanes on site by Saturday.': 'tres edecanes en sitio el sábado.',
    'Events · Hotel group': 'Eventos · Grupo hotelero',
    '“Clear pricing, no surprises.': '“Precios claros, sin sorpresas.', 'Exactly what a brand needs.': 'Justo lo que una marca necesita.',
    'Owner · Fashion label': 'Dueño · Marca de moda',
    'About VPmodels': 'Sobre VPmodels',
    'Request this model →': 'Solicitar este modelo →', '♥ Add to shortlist': '♥ Agregar a mi lista', '♥ In your shortlist': '♥ En tu lista',
    // attributes
    '@VPmodels home': 'Inicio de VPmodels', '@Main': 'Principal', '@Open your shortlist': 'Abrir tu lista', '@Open menu': 'Abrir menú', '@Close menu': 'Cerrar menú',
    '@Grid view': 'Vista en cuadrícula', '@Index view': 'Vista en lista', '@Previous review': 'Reseña anterior', '@Next review': 'Reseña siguiente',
    '@Your name': 'Tu nombre', '@Brand / company': 'Marca / empresa', '@you@brand.com': 'tu@marca.com',
    '@Location, hours, the look you have in mind…': 'Lugar, horario, el look que tienes en mente…', '@Hours, the look you have in mind…': 'Horario, el look que tienes en mente…', '@City / venue': 'Ciudad / lugar',
    '@Chat on WhatsApp': 'Escríbenos por WhatsApp', '@Your talent shortlist': 'Tu lista de talento', '@Close shortlist': 'Cerrar lista', '@Your shortlist': 'Tu lista',
    '@Featured talent': 'Talento destacado', '@Previous model': 'Modelo anterior', '@Next model': 'Modelo siguiente', '@Previous models': 'Modelos anteriores', '@Next models': 'Modelos siguientes',
    '@Model comp card': 'Comp card del modelo', '@Close': 'Cerrar'
  };

  /* words inside "A · B · C" lines (model types, cities, follower counts) */
  const PART = { Photo: 'Foto', Commercial: 'Comercial', Editorial: 'Editorial', Livestream: 'Livestream', Catalog: 'Catálogo', Events: 'Eventos', Beauty: 'Belleza', Fashion: 'Moda' };
  const partTr = p => PART[p] || p.replace(/^([\d.]+K) followers$/, '$1 seguidores');

  /* lines with names or numbers in them */
  const RX = [
    [/^(\d+) more models?$/, (m, n) => `${n} modelo${n > 1 ? 's' : ''} más`],
    [/^(\d+) more$/, '$1'],
    [/^(.+) added · (\d+) in shortlist$/, '$1 · en tu lista ($2)'],
    [/^Often booked with (.+)$/, 'Suelen reservarse con $1'],
    [/^(Add|Show) (.+) to shortlist$/, 'Agregar a $2 a tu lista'],
    [/^Add (.+)$/, 'Agregar a $1'], [/^Show (.+)$/, 'Ver a $1'], [/^Remove (.+)$/, 'Quitar a $1'],
    [/^(.+) is available for (.+) bookings\. Full comp card, rates and availability are sent with your shortlist within 24 hours\.$/, (m, n, t) => `${n} está disponible para reservas de ${t.replace(/ and /, ' y ').split(' y ').map(x => (PART[x.charAt(0).toUpperCase() + x.slice(1)] || x).toLowerCase()).join(' y ')}. Te enviamos su comp card, tarifas y disponibilidad con tu lista en menos de 24 horas.`],
    [/^(\d+) \/ (\d+)$/, '$1 / $2']
  ];

  const tr = (raw, attr) => {
    const k = (attr ? '@' : '') + raw.replace(/\s+/g, ' ').trim();
    if (k in D) return D[k];
    const t = attr ? k.slice(1) : k;
    for (const [re, rep] of RX) if (re.test(t)) return t.replace(re, rep);
    if (t.includes(' · ')) { const out = t.split(' · ').map(partTr).join(' · '); if (out !== t) return out; }
    return null;
  };

  const SKIP = 'script,style,.cro,.notes-toggle,.lang,[data-no-tr]';
  const done = new WeakSet();
  const trText = n => {
    if (done.has(n)) return;
    const el = n.parentElement; if (!el || el.closest(SKIP)) return;
    const s = n.textContent; if (!/[A-Za-z]/.test(s)) return;
    const m = s.match(/^(\s*)([\s\S]*?)(\s*)$/);
    const out = tr(m[2]);
    if (out !== null && out !== m[2]) { done.add(n); n.textContent = out ? m[1] + out + m[3] : m[1]; }
  };
  const trAttrs = el => {
    ['placeholder', 'aria-label', 'title'].forEach(a => {
      const v = el.getAttribute && el.getAttribute(a); if (!v) return;
      const out = tr(v, true); if (out && out !== v) el.setAttribute(a, out);
    });
  };
  const walk = root => {
    if (root.nodeType === 3) return trText(root);
    if (root.nodeType !== 1 || root.closest(SKIP)) return;
    trAttrs(root);
    root.querySelectorAll('[placeholder],[aria-label],[title]').forEach(trAttrs);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const list = []; let n; while ((n = w.nextNode())) list.push(n);
    list.forEach(trText);
  };

  document.title = 'VPmodels · Modelos y talento en El Salvador · Sesiones, eventos y livestreams';
  const md = document.querySelector('meta[name="description"]');
  if (md) md.content = 'VPmodels es una agencia de talento en El Salvador. Reserva modelos profesionales para sesiones de fotos, comerciales, ferias, activaciones de marca y livestreams. Cotización gratis en 24 horas.';
  walk(document.body);

  new MutationObserver(muts => muts.forEach(mu => {
    if (mu.type === 'characterData') { done.delete(mu.target); trText(mu.target); }
    else if (mu.type === 'attributes') trAttrs(mu.target);
    else mu.addedNodes.forEach(walk);
  })).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['aria-label', 'placeholder'] });
})();
