import { l, type Lang } from './profile'

export const chapters = [
  l('El reto', 'The challenge'),
  l('Concepto y proceso', 'Concept and process'),
  l('Sistema visual', 'Visual system'),
  l('Aplicaciones y resultado', 'Applications and outcome'),
]
export const projects = [
  {
    slug: 'cockpit',
    focus: l('Interfaz para asistentes de IA', 'UI design for AI assistants'),
    name: 'Cockpit',
    color: '#ffb6d4',
    logo: 'LogoCockpit',
    category: l('Asistentes de IA', 'AI assistants'),
    role: l('Diseño de producto, interfaz y dirección de arte', 'Product design, UI and art direction'),
    tools: 'Rust, GPUI, Illustrator, Canva',
    summary: l(
      'Cómo mantener cada conversación, sus reglas y sus archivos en el proyecto correcto cuando trabajas con varios asistentes de IA.',
      'Keeping conversations, rules and files in the right project while working with multiple AI assistants.',
    ),
    shots: [
      { file: 'cockpit-chat', label: l('Chat y panel de proyectos', 'Chat and project sidebar') },
      { file: 'cockpit-assistants', label: l('Configuración de asistentes', 'Assistant settings') },
    ],
    copy: [
      l(
        'En una agencia puedo pasar de un calendario de contenidos a la revisión de una app en segundos. Una instrucción útil para un cliente puede ser un error en el siguiente. La interfaz tenía que dejar claro dónde se aplicaba cada decisión.',
        'At an agency I can switch from a content calendar to reviewing an app in seconds. A good instruction for one client can be a mistake for the next. Each decision needed a clear scope.',
      ),
      l(
        'Separé las instrucciones del proyecto de las que pertenecen a un solo chat. Probé el recorrido con datos ficticios, cerrando y abriendo conversaciones para verificar qué se conservaba. También trabajé en la asociación de archivos y citas con su borrador.',
        'I separated project instructions from rules for a single chat. I reopened conversations with sample data to check what persisted. I also worked on keeping files and quotes with their original draft.',
      ),
      l(
        'La barra lateral identifica el proyecto y el chat sin competir con el mensaje que estás escribiendo. Ajusté el foco del teclado en los diálogos y revisé los estados de selección en temas claros y oscuros.',
        'The sidebar identifies the project and conversation while keeping the draft in focus. I adjusted keyboard focus in dialogs and reviewed selection states in light and dark themes.',
      ),
      l(
        'El usuario puede retomar un borrador después de abrir el menú. Para presentar el producto, desarrollé la web bilingüe de la suite y adapté sus galerías y videos. En la campaña mostré una tarea cotidiana, comparar dos documentos.',
        'A draft survives a trip through the menu. I built the bilingual suite website and localized its galleries and videos. For the campaign I chose an everyday task, comparing two documents.',
      ),
    ],
  },
  {
    slug: 'cluster',
    focus: l('Diseño UX para gestión de proyectos', 'Project management UX design'),
    name: 'Cluster',
    color: '#8ee6d2',
    logo: 'LogoCluster',
    category: l('Gestión de proyectos', 'Project management'),
    role: l('UX, interfaz y localización', 'UX, UI and localization'),
    tools: 'Rust, GPUI, Canva',
    summary: l(
      'Del mensaje a la tarea, con una persona responsable y una fecha de entrega visibles en el tablero.',
      'From message to task, with an owner and a due date visible on the board.',
    ),
    shots: [
      { file: 'cluster-board', label: l('Tablero de trabajo en equipo', 'Team board') },
      { file: 'cluster-timeline', label: l('Cronograma de proyectos', 'Project timeline') },
    ],
    copy: [
      l(
        'Un mismo equipo puede llevar varios clientes a la vez. Al cambiar de espacio, hasta un filtro de calendario olvidado puede hacer que una tarea parezca perdida.',
        'A team can handle several clients at once. When switching workspaces, even a leftover calendar filter can make an assignment seem to disappear.',
      ),
      l(
        'Seguí una solicitud desde el chat hasta la tarjeta del proyecto. Revisé los vínculos entre mensajes y tareas y ajusté los filtros para que respetaran el equipo activo.',
        'I followed a request from chat to project card. I reviewed how messages and tasks connect, then scoped calendar filters to the active team.',
      ),
      l(
        'En el tablero, el estado agrupa las tarjetas. En el cronograma, las fechas organizan el mismo trabajo. Ajusté la navegación compacta y los accesos de teclado para poder alternar entre estas vistas.',
        'On the board, status groups the cards. On the timeline, dates organize the same work. I adjusted compact navigation and keyboard access to switch between views.',
      ),
      l(
        'Probé el paso del espacio personal a clientes, facturación y tareas en ambos idiomas. En el teléfono, los controles medidos conservaron un área de al menos 44 puntos por lado.',
        'I tested the route from personal space to clients, billing and tasks in both languages. On mobile, the controls we measured kept a target of at least 44 points per side.',
      ),
    ],
  },
  {
    slug: 'kepler',
    focus: l('Diseño de interfaz de inventario', 'Inventory management UI design'),
    name: 'Kepler',
    color: '#a5c8ff',
    logo: 'kepler',
    category: l('Operaciones e inventario', 'Operations and inventory'),
    role: l('Diseño de flujos e implementación de interfaz', 'Workflow design and UI implementation'),
    tools: 'Rust, GPUI, Canva',
    summary: l(
      'Una vista de compras que distingue lo que se pidió de lo que ya llegó al inventario.',
      'A purchasing flow that separates what was ordered from what actually arrived.',
    ),
    shots: [
      { file: 'kepler-home', label: l('Inicio de Mi negocio', 'My business home') },
      { file: 'kepler-order', label: l('Registro de compras', 'Purchase entry') },
    ],
    copy: [
      l(
        'Un pedido puede llegar en varias entregas. Si la pantalla muestra una sola cifra, es fácil confundir lo que se compró con lo que ya está en el almacén.',
        'An order can arrive in several deliveries. With just one number on screen, it is easy to mistake the amount ordered for stock on hand.',
      ),
      l(
        'Recorrí la compra desde el alta del proveedor hasta la recepción. Trabajé en los formularios en español e inglés para que cambiar de idioma conservara los nombres introducidos por el negocio.',
        'I traced a purchase from adding a supplier to receiving stock. I worked on bilingual forms so switching languages would preserve the business’s own names.',
      ),
      l(
        'Agrupé las acciones de compra e inventario por tarea. Revisé la búsqueda en Mi negocio y el espacio que necesita su botón para seguir siendo fácil de pulsar en un teléfono pequeño.',
        'I grouped purchasing and inventory actions by task. In My Business I reviewed search and the space its button needs to remain easy to tap on small phones.',
      ),
      l(
        'En el carrusel seguí un pedido de leche que llega en varias entregas. Cada imagen distingue la cantidad pedida, la que ya entró al inventario y la que falta por recibir.',
        'The carousel follows a milk order that arrives in separate deliveries. It shows how much was ordered, how much is already in stock and how much is still due.',
      ),
    ],
  },
  {
    slug: 'tess',
    focus: l('UX móvil para restaurantes', 'Mobile UX for restaurant ordering'),
    name: 'Tess',
    color: '#ffae88',
    logo: 'tess',
    category: l('Punto de venta para restaurantes', 'Restaurant point of sale'),
    role: l('UX móvil y accesibilidad', 'Mobile UX and accessibility'),
    tools: 'Rust, GPUI, Xcode, Canva',
    summary: l(
      'Una sala en 3D y una lista de mesas para tomar comandas desde el teléfono durante el servicio.',
      'A 3D floor plan and a table list for taking orders on a phone during service.',
    ),
    shots: [
      { file: 'tess-room', label: l('Plano del salón en 3D', '3D dining room') },
      { file: 'tess-list', label: l('Las mismas mesas en lista', 'The same tables in list view') },
    ],
    copy: [
      l(
        'En el plano de prueba, seis mesas cabían en la pantalla de un iPhone 13 mini. Pero cada una ofrecía solo 34,7 puntos de ancho para tocarla. En pleno servicio, dos mesas cercanas son fáciles de confundir.',
        'Six tables fit on an iPhone 13 mini in our test layout, but each had only 34.7 points of touch width. During service it is easy to hit the next table by mistake.',
      ),
      l(
        'Separé el tamaño de la mesa dibujada de su área táctil. Probé ambas vistas en el simulador, cambié el idioma y volví al plano para verificar la separación entre controles.',
        'I separated the size of the drawn table from its touch target. I tested both views in the simulator, switched languages and returned to the floor plan to check spacing.',
      ),
      l(
        'El plano permite reconocer la mesa por su posición. La lista da prioridad al nombre y al estado. En las dos vistas se conserva la identificación que usa el equipo del restaurante.',
        'The plan lets staff recognize a table by position. The list puts its name and status first. Both views keep the identifiers used by the restaurant team.',
      ),
      l(
        'En el plano de seis mesas, cada una tiene ahora una zona táctil de 44 × 44 puntos. El equipo puede tocar el borde de una mesa para seleccionarla sin perder de vista la distribución del salón.',
        'Each of the six tables in the demo has a 44 × 44 point touch target. Staff can tap near the edge of a table to select it while keeping the entire floor plan in view.',
      ),
    ],
  },
  {
    slug: 'obliterate',
    focus: l('Visualización del espacio en disco', 'Disk usage visualization'),
    name: 'Obliterate',
    color: '#ceb5ff',
    logo: null,
    category: l('Análisis de almacenamiento', 'Storage analysis'),
    role: l('Visualización de datos y UX de escritorio', 'Data visualization and desktop UX'),
    tools: 'Rust, GPUI, Canva',
    summary: l(
      'Un mapa de disco para investigar qué ocupa espacio y entender las relaciones entre archivos.',
      'A disk map for exploring storage use and the relationships between files.',
    ),
    shots: [
      { file: 'obliterate', label: l('Mapa de disco con archivos de prueba', 'Disk map with sample files') },
    ],
    copy: [
      l(
        'Un archivo puede mostrar un tamaño distinto del espacio que realmente ocupa. Antes de decidir qué revisar, hace falta saber qué cifra estamos mirando.',
        'A file can report a size different from the space it occupies. Before choosing what to inspect, you need to know which number you are looking at.',
      ),
      l(
        'Probé el recorrido desde una carpeta hasta sus archivos más grandes y revisé cómo se presentan las referencias entre ellos. Trabajé en la conexión con Cockpit para consultar un análisis local.',
        'I followed a folder down to its largest files and reviewed how references between files appear. I worked on the link to Cockpit for inspecting a local scan.',
      ),
      l(
        'El selector distingue el tamaño lógico del espacio en disco. La jerarquía de carpetas mantiene visible el contexto mientras el usuario compara tamaños y sigue los vínculos.',
        'A selector distinguishes logical size from disk usage. The folder hierarchy keeps the current location visible while the user compares sizes and follows links.',
      ),
      l(
        'La demostración utiliza archivos ficticios para poder comparar las dos mediciones sin exponer documentos personales. La campaña presenta el mismo recorrido desde la elección de la carpeta.',
        'The demo uses sample files to compare both measurements without exposing personal documents. The campaign follows that same path, starting with choosing a folder.',
      ),
    ],
  },
]
export type Project = (typeof projects)[number]
export const work = (lang: Lang, file: string) => '/work/' + lang + '/' + file
export const slide = (lang: Lang, p: Project, n: number) => work(lang, p.name + '-' + n + '.webp')
