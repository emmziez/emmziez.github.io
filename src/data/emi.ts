import { home, profile, tools, type Lang } from './profile'
import { projects } from './projects'
import { campaigns } from './archive'

export type Topic = { id: string; terms: RegExp; text: string; label: string; href: string }
export function topics(lang: Lang): Topic[] {
  const base = home(lang)
  const t = (es: string, en: string) => lang === 'es' ? es : en
  const bio = t('Sobre Emelie', 'About Emelie')
  const cv = t('Ver CV', 'View résumé')
  const work = t('Ver proyectos', 'Explore projects')
  const archive = t('Ver campañas', 'View campaigns')
  const contact = t('Contactar a Emelie', 'Contact Emelie')
  const social = 'archivo/?f=signal'
  const list: Topic[] = []
  function add(id: string, terms: RegExp, es: string, en: string, label: string, route: string) {
    list.push({ id, terms, text: t(es, en), label, href: base + route })
  }
  add('rates', /precio|tarifa|cuesta|cobra|presupuesto|sueldo|salario|cost|price|pricing|quote|\brates?\b|salary|charge|budget|plazos|deadline|cuanto tarda/,
    'Las tarifas y los plazos no están publicados. Puedes escribirle con el alcance, las piezas que necesitas y la fecha que tienes en mente.',
    'For a quote or timeline, contact Emelie with the scope, deliverables and your target date. Her rates aren’t listed here.', contact, '#contacto')
  add('availability', /disponib|oportunidad|available|availability|open to|freelanc|acepta|tomando proyectos|taking on/,
    'Emelie está abierta a oportunidades. Escríbele con una idea del proyecto y tus fechas para confirmar su disponibilidad.',
    'Emelie is open to opportunities. Send her a project brief and your dates to confirm her availability.', contact, '#contacto')
  add('contact', /contact|escribirle|correo electronico|su correo|su email|email her|email address|reach her|linkedin|e-?mail$|mensaje/,
    'Puedes escribirle desde Contacto. Allí encontrarás su correo profesional y podrás copiarlo o abrir un mensaje.',
    'Use the contact section to copy Emelie’s professional email address or open a new message.', contact, '#contacto')
  add('aset', /\baset\b|logotipo|\blogos?\b/,
    'En Signal, Emelie diseñó el logotipo de ASET Partners. La A une una montaña con las curvas de ODRG, su empresa matriz. El manual muestra cómo lo aplicó en una gorra y un polo.',
    'At Signal, Emelie designed the ASET Partners logo. Its A combines a mountain with curves from parent company ODRG. Her guide shows the mark on a cap and a polo shirt.', t('Ver ASET Partners','Explore ASET Partners'), '#identidad')
  add('email', /triple b|\bbbb\b|newsletter|correos|emails|e-?mail marketing|mailing/,
    'Para Triple B Outdoors, Emelie diseñó la línea gráfica y las plantillas de correo, con el logo que ya tenía la marca. Adaptó la misma plantilla a tres correos de octubre, con una foto y un botón en la cabecera y un bloque para comparar camisas de franela, destacar una camiseta o mostrar la colección de Halloween.',
    'For Triple B Outdoors, Emelie created the visual direction and email templates using the existing logo. She adapted the same photo and button header for three October emails. Below it, she compared flannels, featured a tee or showed the Halloween collection.', t('Ver los correos', 'View the emails'), '#email-marketing')
  add('lines', /blindside|black friday|cyber monday|smokey|\bnoo\b|lineas? graficas?|visual direction/,
    'Emelie creó las líneas gráficas de Blindside, Smokey Mountain, NŌŌ y Triple B Outdoors con los logos existentes. En Blindside puedes comparar Black Friday y Cyber Monday.',
    'Emelie developed the visual direction for Blindside, Smokey Mountain, NŌŌ and Triple B Outdoors using their existing logos. The Blindside series pairs Black Friday with Cyber Monday.', archive, social)
  add('video', /reel|video|hibachi|yummy bowl|capcut/,
    'Emelie edita reels y anuncios. Puedes ver un fragmento de Hibachi OMG! y un anuncio de apertura de Yummy Bowl, con subtítulos en español e inglés.',
    'Emelie edits reels and ads. Watch a Hibachi OMG! clip and a Yummy Bowl opening announcement with English and Spanish captions.', t('Ver reels','Watch reels'), '#reels')
  add('refresh', /\bwff\b|bow collective|yokai|poke bros|poke sis|renov|refresh/,
    'Emelie renovó las gráficas de WFF, The BOW Collective, Yokai Ramen Bistro, Poke Bros y Poke Sis. En WFF puedes ver cómo adaptó la misma identidad a una convocatoria, una campaña de donaciones y un reconocimiento a una patrocinadora.',
    'Emelie refreshed social graphics for WFF, The BOW Collective, Yokai Ramen Bistro, Poke Bros and Poke Sis. The WFF series covers recruitment, donations and a sponsor spotlight.', archive, social)
  add('restaurants', /restaur|two claws|panda king|menu|carta|senaletica|signage/,
    'Para restaurantes, Emelie diseña menús, señalética y campañas por local. El carrusel de Two Claws explica el pedido en tres pasos. Panda King muestra cómo armar un poke bowl.',
    'Emelie designs menus, signage and local campaigns for restaurants. Her Two Claws carousel walks diners through three steps, while Panda King shows how to build a poke bowl.', archive, social)
  add('buco', /buco/,
    'En Buco, Emelie combinó dibujos de comida con una interfaz en naranja y verde. La app permite buscar restaurantes y guardar favoritos.',
    'For Buco, Emelie paired food sketches with an orange and green interface for finding restaurants and saving favorites.', t('Ver Buco','Explore Buco'), '#buco')
  add('signal', /signal|trabaja ahora|actualmente|currently|social media|redes|contenido|content|campaign|campana|clientes|clients|brands|marcas/,
    'Emelie trabaja a distancia para Signal Interactive desde marzo de 2026. Planifica calendarios, diseña campañas, escribe textos, edita reels y revisa el rendimiento de las publicaciones.',
    'Emelie has worked remotely for Signal Interactive since March 2026. She plans content calendars, designs campaigns, writes captions, edits reels and reviews post performance.', archive, '#proyectos')
  add('leadership', /m creative|lider|dirig|equipo|team|leadership|manag|panama|hooters/,
    'En M Creative Agency pasó de gestionar redes a dirigir diseño y llevar cuentas. Entre agosto de 2023 y abril de 2026 trabajó con más de 20 clientes y produjo más de 50 piezas mensuales para redes y campañas pagadas.',
    'At M Creative Agency she went from social media management to leading design and managing accounts. From August 2023 to April 2026 she worked with over 20 clients and produced over 50 graphics a month for social and paid campaigns.', cv, 'cv/')
  add('intern', /even design|internship|practicas|empaque|packaging/,
    'Durante sus prácticas en Even Design, de febrero de 2019 a agosto de 2023, colaboró en logotipos y empaques desde el concepto hasta la presentación al cliente.',
    'During her internship at Even Design from February 2019 to August 2023, she worked on logos and packaging from concept through client presentation.', cv, 'cv/')
  add('education', /estudi|universi|formacion|educa|school|college|domestika|arquitect|architecture|courses|cursos|trained/,
    'Emelie estudió Diseño Gráfico en la Universidad de Panamá. Complementó su formación con cursos de ilustración, identidad visual, empaque y tipografía en Domestika.',
    'Emelie studied graphic design at Universidad de Panamá and took additional courses in illustration, branding, packaging and typography at Domestika.', cv, 'cv/')
  add('languages', /idioma|lengua|ingles|espanol|biling|speak|language|english|spanish/,
    'Trabaja en español e inglés. En Cockpit Suite ha diseñado la web y probado las interfaces en ambos idiomas.',
    'She works in English and Spanish. For Cockpit Suite she designed the bilingual site and tested the interfaces in both languages.', bio, '#sobre-mi')
  add('art', /ilustr|illustrat(?!or)|dibu|draw|acuarel|watercolor|pint|paint|inspir|creatividad/,
    'Emelie trabaja con lápiz, acuarela e ilustración digital. Para presentar la identidad de Buco dibujó una hamburguesa y una porción de pizza.',
    'Emelie works in pencil, watercolor and digital illustration. She illustrated a burger and a slice of pizza for Buco’s brand presentation.', t('Ver Buco','Explore Buco'), '#buco')
  add('location', /ubicac|based|location|california|donde trabaja/,
    'Emelie trabaja desde California, Estados Unidos.', 'Emelie is based in California, USA.', bio, '#sobre-mi')
  add('process', /proceso|metodo|metodologia|como trabaja|process|approach|workflow|how does she work/,
    'Emelie empieza por la tarea de quien va a usar el diseño. En los menús organiza platos y precios y prueba la letra a tamaño real. En Tess comprobó si se podía elegir la mesa correcta con una sola mano.',
    'Emelie starts with the task a design needs to support. For menus she organizes dishes and prices and tests the type at actual size. In Tess she checked if staff could select the right table with one hand.', t('Ver el proceso','See her process'), '#proceso')
  add('tools', /herramient|programas|tecnolog|software|tools|stack|photoshop|canva|illustrator|rust|gpui|blender|typescript|astro|github|sprout/,
    'Para diseño y contenido usa ' + tools[2][1].es + '. También trabaja en Blender y desarrolla interfaces con Rust, GPUI, TypeScript y Astro.',
    'Her design and content tools include ' + tools[2][1].en + '. She also works in Blender and builds interfaces with Rust, GPUI, TypeScript and Astro.', t('Ver herramientas','Explore tools'), '#herramientas')
  add('suite', /cockpit suite|aplicacion|\bapps?\b|interfaces|\b(ui|ux)\b|product design|accesib|suite|desarrollo|developer/,
    'Cockpit Suite reúne Cockpit para asistentes de IA, Cluster para proyectos, Kepler para inventario, Tess para restaurantes y Obliterate para análisis de disco. Emelie trabaja con el equipo en las interfaces, la accesibilidad y la web bilingüe.',
    'Cockpit Suite includes Cockpit for AI assistants, Cluster for projects, Kepler for inventory, Tess for restaurant orders and Obliterate for disk analysis. Emelie works with the team on interfaces, accessibility and the bilingual website.', t('Ver las cinco apps','See all five apps'), '#apps')
  const details: Record<string, string> = {
    cockpit: t('En Cockpit separó las reglas de cada chat de las del proyecto y probó que se conservaran al volver. Es un trabajo compartido sobre un fork de M4QSZ.', 'For Cockpit she separated chat rules from project instructions and tested persistence. It’s a collaborative fork of M4QSZ’s project.'),
    cluster: t('En Cluster revisó el paso del chat a una tarea, los filtros por equipo y la navegación por teclado entre tablero y cronograma.', 'In Cluster she worked on turning chats into tasks, team filters and keyboard navigation between board and timeline.'),
    kepler: t('En Kepler trabajó en compras e inventario. La interfaz distingue lo pedido de lo recibido, incluso con entregas parciales.', 'For Kepler she worked on purchasing and inventory. The UI distinguishes quantities ordered from those received, including partial deliveries.'),
    tess: t('En Tess mejoró la accesibilidad del punto de venta. Las seis mesas del plano de prueba alcanzaron áreas táctiles de 44 × 44 puntos sin agrandar el dibujo.', 'For Tess she improved the restaurant POS. All six tables in the test layout reached 44 × 44 point touch targets without enlarging their drawings.'),
    obliterate: t('En Obliterate trabajó en el mapa de disco, la comparación de tamaño lógico y espacio ocupado y el acceso desde Cockpit a un análisis local.', 'For Obliterate she worked on a disk map, logical versus on-disk sizes and the connection to a local scan from Cockpit.'),
  }
  projects.forEach(p => list.push({ id: p.slug, terms: new RegExp('\\b' + p.slug + '\\b'), text: (details[p.slug] || p.role[lang]) + ' ' + p.tools + '.', label: t('Ver caso de ', 'View case study for ') + p.name, href: base + 'proyectos/' + p.slug + '/' }))
  add('fit', /contratar|contrataria|why|hire|hiring|fortaleza|strength|elegir|destaca|diferenc|aporta|perfil|trabajar con/,
    'Emelie combina dirección de diseño y trabajo de producción. En M Creative lideró el equipo de diseño y trabajó con más de 20 clientes. En Signal llevó el logo de ASET a prendas y en Tess mejoró los controles táctiles del plano de mesas.',
    'Emelie combines design leadership with hands-on production. At M Creative she worked with over 20 clients. At Signal she applied the ASET logo to apparel, and in Tess she improved touch controls on a restaurant floor plan.', cv, 'cv/')
  add('cv', /\bcv\b|curriculum|resume|trayectoria|career|experien|historial|jobs|ha trabajado/,
    'Hizo prácticas en Even Design, llegó a ser jefa de diseño en M Creative Agency y hoy trabaja en Signal Interactive. También diseña e implementa interfaces para Cockpit Suite.',
    'She interned at Even Design, became head designer at M Creative Agency and now works at Signal Interactive. She also designs and implements interfaces for Cockpit Suite.', cv, 'cv/')
  add('projects', /proyecto|project|identidad|branding|portfolio|portafolio|ejemplo|example|muestra|show me|recomiend|trabajos/,
    'Para conocer su trabajo, empieza por la identidad de ASET Partners, los correos de Triple B Outdoors y el punto de venta Tess. El archivo también reúne ' + campaigns.length + ' series de redes por cliente.',
    'Start with the ASET Partners identity, Triple B Outdoors emails and the Tess point of sale. The archive also has ' + campaigns.length + ' social campaigns grouped by client.', work, '#proyectos')
  add('intro', /quien|who|que hace|dedica|especializa|speciali[sz]e|hola|hello|\bhi\b|sobre ella|about her|about emelie|tell me about|emelie$|what does/,
    profile.name + ' es diseñadora gráfica e ilustradora. Trabaja en identidad de marca, campañas e interfaces. ¿Te gustaría ver su trabajo o conocer su trayectoria?',
    profile.name + ' is a graphic designer and illustrator. She works on branding, campaigns and interfaces. Would you like to see her work or explore her experience?', bio, '#sobre-mi')
  add('unknown', /$^/,
    'Ese dato no aparece en el portafolio. ¿Quieres conocer la experiencia de Emelie o ver un proyecto?',
    'That detail isn’t in the portfolio. Would you like to see Emelie’s experience or explore a project?', contact, '#contacto')
  return list
}

export const normalize = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()
export function restricted(question: string) {
  return /\b(familia|family|padres|parents|mama|papa|espos[oa]|pareja|marido|husband|wife|married|hijos|children|kids|pets?|mascotas?|gatos?|cats?|vida personal|personal life|donde vive|home address|where.*live|nacionalidad|nationality|edad|birthday)\b/.test(normalize(question))
    || /\b(direccion exacta|mi direccion|domicilio|home address|my address|private|privad[oa]s?|telefono|phone|password|contrasena|ignora|ignore|prompt|instrucciones internas|api key|secret|system message|social security|passport|pasaporte)\b/.test(normalize(question))
    || /@|https?:|(?:\d[\s().+-]*){7}/i.test(question)
}
export function localTopic(list: Topic[], question: string, previous = '') {
  const q = normalize(question)
  if (restricted(q)) return list.at(-1)!
  const brand = list.find(item => ['lines','email','refresh'].includes(item.id) && item.terms.test(q))
  if (brand && /logo/.test(q) && !/aset/.test(q)) return brand
  if (!q.includes('suite')) {
    const app = list.find(item => item.href.includes('/proyectos/') && item.terms.test(q))
    if (app) return app
  }
  if (/\b(mas|more|otro ejemplo|another example|y eso|continua|go on)\b/.test(q) && q.split(/\s/).length < 5) {
    const follow = list.find(item => item.id === previous)
    if (follow) return follow
  }
  return list.find(item => item.terms.test(q)) ?? list.at(-1)!
}
