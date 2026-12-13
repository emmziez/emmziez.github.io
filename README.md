<a href="https://emelie-portfolio.emelie-fve03.workers.dev/"><img src="./public/art/share.jpg" width="100%" alt="Emelie Rowland, diseñadora gráfica e ilustradora. Abrir mi portafolio."></a>

<p align="center">
  <a href="https://emelie-portfolio.emelie-fve03.workers.dev/"><strong>Ver portafolio</strong></a> &nbsp; · &nbsp;
  <a href="https://emelie-portfolio.emelie-fve03.workers.dev/en/">English</a> &nbsp; · &nbsp;
  <a href="https://emelie-portfolio.emelie-fve03.workers.dev/cv/">CV</a> &nbsp; · &nbsp;
  <a href="https://github.com/emmziez">Mi perfil</a> &nbsp; · &nbsp;
  <a href="mailto:emelie.fve03@gmail.com">Contacto</a>
</p>

## Del boceto a la pantalla

En la portada de mi portafolio hay un gato escondido entre las flores. Dibujé el jardín en dos capas de SVG para que los pétalos pudieran pasar por delante de mi retrato. Si mueves el cursor, el gato te sigue con la mirada. También puedes tocarlo.

### Tres proyectos para empezar

* **[ASET Partners](https://emelie-portfolio.emelie-fve03.workers.dev/#identidad)**. En la A del logotipo combiné la silueta de una montaña con las curvas de la marca matriz. La guía muestra el símbolo en una gorra y la marca completa en un polo.
* **[Buco](https://emelie-portfolio.emelie-fve03.workers.dev/#buco)**. Dibujé los antojos que dan pie a una búsqueda. El naranja de la marca también señala dónde tocar para guardar un restaurante.
* **[Cockpit](https://emelie-portfolio.emelie-fve03.workers.dev/proyectos/cockpit/)**. Diseñé la forma de distinguir una instrucción para un solo chat de otra que se aplica a todo un proyecto.

[Explorar el archivo visual](https://emelie-portfolio.emelie-fve03.workers.dev/archivo/) · [Ver los cinco casos de la suite](https://emelie-portfolio.emelie-fve03.workers.dev/#apps)

<details>
<summary><strong>Cómo está hecho el sitio</strong> · Astro, TypeScript, SVG y Cloudflare Workers AI</summary>

### Vista previa local

Con Node.js 22 y npm, abre la carpeta del proyecto y ejecuta estos comandos.

```sh
npm ci
npm run dev
```

La portada en español está en [localhost:4321](http://localhost:4321/) y la inglesa en [/en/](http://localhost:4321/en/). El sitio usa rutas desde la raíz. Ábrelo con un servidor local.

### Emi, asistente del portafolio

El avatar de Emi abre el chat en todas las páginas. El sitio en Cloudflare usa Workers AI. La vista estática utiliza respuestas locales. Para probar respuestas generadas, inicia una sesión local de Wrangler con tu propia cuenta de Cloudflare. Evita guardar claves en el repositorio.

```sh
npm run build
npm run preview:ai
```

Abre [la vista local con Emi](http://127.0.0.1:4326/). Con el servidor activo, `npm run test:ai` comprueba dos respuestas reales, el rechazo de consultas no válidas y el modo sin servicio. La prueba consume una parte de la [cuota diaria de Workers AI](https://developers.cloudflare.com/workers-ai/platform/pricing/). No requiere una clave en el navegador. El modelo configurado es `@cf/meta/llama-3.3-70b-instruct-fp8-fast`.

La página consulta `GET /api/emi.json` al abrir el chat. El Worker responde con la disponibilidad de la integración. Cuando está disponible, el navegador envía a `POST /api/emi` la pregunta, el idioma y el identificador del último tema. El Worker utiliza una selección de textos del portafolio para generar la respuesta. Las preguntas de contacto, tarifas y disponibilidad tienen respuestas preparadas. Las conversaciones viven en la memoria de la pestaña y se borran al recargar o usar el botón de reinicio. El servicio aplica un límite de 12 solicitudes de IA por minuto por IP en cada ubicación de Cloudflare. Si se alcanza, la interfaz usa las respuestas locales. Los enlaces se eligen en el sitio.

El archivo estático `public/api/emi.json` activa el modo local en la vista de Astro. En producción, Cloudflare enruta `/api/*` al Worker antes de servir archivos estáticos. Las preguntas sobre la vida privada se descartan antes de llamar al modelo. El navegador comprueba el mismo filtro antes de enviar las preguntas.

### Editar

| Cambiar | Archivo |
| --- | --- |
| Avatar, chat y estilos | `public/art/emi.webp`, `src/components/Emi.astro`, `src/scripts/emi.ts` y `src/styles/emi.css` |
| Temas, respuestas locales, enlaces y conexión a la IA | `src/data/emi.ts`, `worker/emi.ts` y `wrangler.jsonc` |
| Nombre, presentación, ubicación, correo, enlaces y trayectoria | `src/data/profile.ts` |
| Casos de estudio, rol, herramientas y capturas | `src/data/projects.ts` |
| Textos de las piezas y guiones | `src/data/campaign.json` |
| Series por cliente, etiquetas y filtros | `src/data/archive.ts` y `src/components/ClientBundle.astro` |
| Email marketing de octubre | `src/components/EmailShowcase.astro` y `public/work/signal/email/` |
| Campañas y reels de Signal | `src/components/SocialShowcase.astro`, `src/components/SignalReels.astro` y `public/work/signal/` |
| Identidades e interfaces | `src/components/Identities.astro`, `src/components/ProductShowcase.astro` y `src/styles/product-showcase.css` |
| Composición de la portada y controles interactivos | `src/components/Studio.astro`, `src/components/Garden.astro`, `src/components/NightSky.astro`, `src/components/BotanicalFrame.astro`, `src/styles/studio.css` y `src/scripts/studio.ts` |
| Arte de portada y recursos optimizados | `public/art/` |
| Piezas, subtítulos y videos en español e inglés | `public/work/` |
| Fondo vectorial, retrato y vistas previas | [design/arte.md](design/arte.md) |
| Extracto e idiomas del CV | `src/data/resume.ts` |
| Selección para el CV con portafolio | `src/components/PortfolioPrint.astro` |

Tras modificar el CV, mantén abierto el servidor local y ejecuta `npm run pdf` en otra sesión. Se necesita Google Chrome. El script genera el CV breve de una página A4 y la versión con dos páginas de proyectos. Comprueba el número de páginas en español e inglés. Los archivos de descarga están en `public/cv/`.

### Verificar

```sh
npm run check
npm run build
npm run preview -- --host 127.0.0.1 --port 4325
```

En otra sesión ejecuta `npm test`. El proyecto usa Astro 5, TypeScript y CSS. El build comprueba rutas locales, fragmentos, recursos, enlaces de idiomas, sitemap y PDF. Las pruebas de navegador con Playwright y axe recorren ambas versiones, prueban siete tamaños, los videos, las imágenes, el teclado y los controles. La prueba de copia simula el portapapeles.

### Privacidad y publicación

Este repositorio reúne el código y las piezas publicadas en el portafolio. El sitio en Cloudflare usa el Worker y los archivos de `dist/`. Las referencias internas de clientes y los originales sin publicar se conservan por separado.

Antes de un despliegue, comprueba la cuenta con `npx wrangler whoami`, selecciona tu cuenta mediante `CLOUDFLARE_ACCOUNT_ID` y verifica que `astro.config.mjs` y `public/robots.txt` apunten al mismo dominio. Con la compilación revisada, ejecuta lo siguiente.

```sh
npx wrangler deploy --dry-run
npx wrangler deploy
BASE_URL=https://emelie-portfolio.emelie-fve03.workers.dev npm run test:ai
```

### Material visual

Los ejemplos de las apps usan datos de demostración. [Cockpit](https://github.com/emmziez/agent-orchestrator) es un fork del proyecto original de M4QSZ. Los casos explican el trabajo de Emelie dentro de un esfuerzo compartido. Los accesos usan las formas de las cuatro marcas disponibles. El acceso a Obliterate muestra un pictograma de almacenamiento.

El retrato se preparó con ImageGen a partir de la foto compartida por Emelie. El [fondo editable](design/jardin-nocturno.svg) y el [retrato en WebP](public/art/emelie.webp) están separados. La copia para la web es un WebP transparente. La composición se ajusta en `src/styles/studio.css`. Consulta [las instrucciones de exportación](design/arte.md) para actualizar las vistas previas.

Los nombres y las piezas pertenecen a sus respectivos titulares. Las licencias de Caveat, Manrope, DM Sans y Fraunces están en `public/licenses/`.

</details>

<p align="center">Si este proyecto te ayudó a crear el tuyo, puedes apoyar mi trabajo.</p>

<p align="center">
  <a href="https://www.paypal.com/donate/?business=emelie.fve03%40gmail.com&amp;currency_code=USD"><img src="./design/paypal.svg" width="228" alt="Donar con PayPal"></a>
</p>
