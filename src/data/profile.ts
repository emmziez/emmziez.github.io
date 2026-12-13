export type Lang = 'es' | 'en'
export const languages = ['es', 'en'] as const
export const l = (es: string, en: string) => ({ es, en })
export const translate = (lang: Lang) => (es: string, en: string) => (lang === 'es' ? es : en)
export const home = (lang: Lang) => (lang === 'es' ? '/' : '/en/')
export const pdf = (lang: Lang) => '/cv/Emelie-Rowland-' + lang.toUpperCase() + '.pdf'

export const dossier = (lang: Lang) => '/cv/Emelie-Rowland-Portfolio-' + lang.toUpperCase() + '.pdf'

export const profile = {
  name: 'Emelie Rowland',
  location: l('California, EE. UU.', 'California, USA'),
  contact: 'emelie.fve03@gmail.com',
  linkedin: 'https://www.linkedin.com/in/emelie-rowland-9b50463b3/',
  github: 'https://github.com/emmziez',
  repository: 'https://github.com/emmziez/agent-orchestrator',
  title: l('Diseñadora gráfica e ilustradora', 'Graphic designer & illustrator'),
  tagline: l(
    'Diseño identidades, campañas e interfaces. A veces, la primera versión de una pantalla es un dibujo a lápiz.',
    'I design brand identities, campaigns and interfaces. Sometimes the first version of a screen is a pencil sketch.',
  ),
  status: l('Abierta a oportunidades', 'Open to opportunities'),
  suite: 'https://cockpit-web.pages.dev/',
  about: [
    l(
      'Me gusta que la ilustración tenga una tarea. En Buco, una app para encontrar restaurantes, dibujé una hamburguesa y una porción de pizza para presentar la marca a partir de un antojo.',
      'I like giving an illustration a job to do. For Buco, a restaurant finder, I drew a burger and a slice of pizza to introduce the brand through a craving.',
    ),
    l(
      'En M Creative Agency pasé de gestionar redes a dirigir el equipo de diseño. Hoy, en Signal Interactive, desarrollo identidades y campañas que van del menú impreso a la pantalla del teléfono.',
      'At M Creative Agency, I went from managing social accounts to leading the design team. Today at Signal Interactive, I develop brand identities and campaigns for everything from printed menus to mobile screens.',
    ),
    l(
      'En Cockpit Suite diseño y programo interfaces. Pruebo cada recorrido en español e inglés, desde la navegación con teclado hasta el uso del teléfono con una sola mano.',
      'At Cockpit Suite, I design and code interfaces. I test them in English and Spanish, from keyboard navigation to one-handed use on a phone.',
    ),
  ],
}
export const experience = [
  {
    org: 'Signal Interactive',
    period: l('Desde mar 2026', 'Mar 2026 to present'),
    job: l('Diseñadora gráfica · Contrato remoto', 'Graphic Designer · Remote contract'),
    detail: [
      l(
        'Creé las líneas gráficas de Blindside, Smokey Mountain, NŌŌ y Triple B Outdoors para redes. Diseñé el logotipo de ASET Partners.',
        'I developed the social media visual styles for Blindside, Smokey Mountain, NŌŌ and Triple B Outdoors. I designed the ASET Partners logo.',
      ),
      l(
        'Planifico calendarios de contenido, redacto textos, edito reels y programo publicaciones para varias marcas.',
        'I plan content calendars, write captions, edit reels and schedule social posts for multiple brands.',
      ),
      l(
        'Diseño plantillas de email marketing para Triple B Outdoors y adapto menús, señalética y anuncios a cada restaurante.',
        'I design email marketing templates for Triple B Outdoors and tailor menus, signage and ads to individual restaurants.',
      ),
      l(
        'Organizo los archivos de cada marca y reviso el rendimiento de las publicaciones.',
        'I organize each brand’s asset library and review how its social posts perform.',
      ),
    ],
  },
  {
    org: 'M Creative Agency',
    period: l('Ago 2023 a abr 2026', 'Aug 2023 to Apr 2026'),
    job: l('Jefa de diseño y ejecutiva de cuentas', 'Head Designer & Account Executive'),
    detail: [
      l(
        'Pasé de gestionar redes sociales a dirigir el equipo de diseño y llevar cuentas de la agencia.',
        'I advanced from managing social media to leading the design team and overseeing client accounts.',
      ),
      l(
        'Trabajé con más de 20 clientes, entre ellos Hooters Panamá, Tosto Coffee Panamá y Kath Fit. Diseñé más de 50 piezas al mes para redes y campañas pagadas.',
        'I designed for over 20 clients, including Hooters Panama, Tosto Coffee Panama and Kath Fit. I produced more than 50 social graphics a month for organic and paid campaigns.',
      ),
      l(
        'Dirigí proyectos de identidad visual y coordiné entregas y revisiones entre clientes, creadores de contenido y editores.',
        'I led brand identity projects and coordinated deadlines and feedback with clients, content creators and editors.',
      ),
    ],
  },
  {
    org: 'Even Design S.A.',
    period: l('Feb 2019 a ago 2023', 'Feb 2019 to Aug 2023'),
    job: l('Prácticas de diseño gráfico', 'Graphic Design Intern'),
    detail: [
      l(
        'Colaboré en el diseño de logotipos y empaques, desde los primeros conceptos hasta las presentaciones para clientes.',
        'I contributed to logo and packaging design, from early concepts through client presentations.',
      ),
    ],
  },
  {
    org: 'Cockpit Suite',
    url: profile.suite,
    period: l('Desde dic 2026', 'Dec 2026 to present'),
    job: l('Diseño de producto y desarrollo de interfaces', 'Product Design & UI Development'),
    detail: [
      l(
        'Diseño e implemento las interfaces de Cockpit, Cluster, Kepler, Tess y Obliterate. Pruebo la navegación por teclado y los controles táctiles. También desarrollé la web bilingüe y diseñé las piezas de lanzamiento.',
        'I design and build the interfaces for Cockpit, Cluster, Kepler, Tess and Obliterate. I test keyboard navigation and touch controls, and I created the bilingual website and launch materials.',
      ),
    ],
  },
]
export const education = [
  l(
    'Universidad de Panamá · Estudios de Diseño Gráfico.',
    'Universidad de Panamá · Graphic design studies.',
  ),
  l(
    'Canadian International School Panama · Ciencias, 2020 a 2021.',
    'Canadian International School Panama · Science, 2020 to 2021.',
  ),
  l(
    'Domestika · Dibujo tradicional, anatomía, ilustración digital, identidad visual, empaque, tipografía y dirección creativa.',
    'Domestika · Traditional drawing, anatomy, digital illustration, visual identity, packaging, typography and creative direction.',
  ),
  l(
    'Canva · Cursos de branding y uso de aplicaciones de Adobe Creative Cloud.',
    'Canva · Courses in branding and Adobe Creative Cloud applications.',
  ),
]
export const tools = [
  [
    l('Ilustración', 'Illustration'),
    l(
      'Acuarela, dibujo a lápiz e ilustración digital',
      'Watercolor, pencil drawing and digital illustration',
    ),
  ],
  [
    l('Identidad y diseño impreso', 'Brand and print design'),
    l(
      'Dirección de arte, tipografía, diseño editorial y empaque',
      'Art direction, typography, editorial design and packaging',
    ),
  ],
  [
    l('Diseño y contenido', 'Design and content'),
    l(
      'Illustrator, Photoshop, Canva, CapCut y Sprout Social',
      'Illustrator, Photoshop, Canva, CapCut and Sprout Social',
    ),
  ],
  [
    l('Gestión de cuentas', 'Account management'),
    l(
      'Planificación de campañas, monday.com y Google Drive',
      'Campaign planning, monday.com and Google Drive',
    ),
  ],
  [
    l('Movimiento y 3D', 'Motion and 3D'),
    l(
      'Reels, animación de personajes y escenas en Blender',
      'Reels, character animation and scenes in Blender',
    ),
  ],
  [
    l('Interfaces y desarrollo', 'UI and development'),
    l(
      'Accesibilidad, Rust, GPUI, TypeScript, Astro y GitHub',
      'Accessibility, Rust, GPUI, TypeScript, Astro and GitHub',
    ),
  ],
]
