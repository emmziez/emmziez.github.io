# Jardín nocturno

El cielo y el colibrí están dibujados en `src/components/NightSky.astro`. El hibisco, los cosmos, las hojas y los capullos están en `src/components/BotanicalFrame.astro`. El componente `src/components/Garden.astro` reúne los dos planos del SVG con el retrato y el gato. El retrato queda entre el cielo y las flores. El gato tiene un botón propio y sigue el movimiento del cursor cuando las animaciones están activas. La textura y las estrellas del fondo están en `public/art/grain.svg` y `public/art/stardust.svg`.

## Archivos editables

* [Fondo vectorial](jardin-nocturno.svg). Contiene los grupos `estrellas`, `cielo`, `flores` y `gato`. El grupo vacío `retrato` permite insertar la foto entre las capas. El área izquierda queda libre para la presentación.
* [Retrato transparente](../public/art/emelie.webp). Edición generativa con ImageGen de la foto facilitada por Emelie, en primer plano y sin la calle de fondo. La versión web en `public/art/emelie.webp` conserva el tamaño de 1263 × 1245 px y la transparencia.
* La firma original está en `public/art/emelie.svg`. La cabecera y el CV en pantalla usan un filtro CSS para mostrarla en blanco.

Las referencias de ilustración y las fotografías del cuaderno y de la tableta quedan fuera de la web y de los PDF de esta edición. Los trabajos comerciales se seleccionan en `src/data/archive.ts`. El portafolio impreso usa una selección independiente en `src/components/PortfolioPrint.astro`.

Para volver a exportar el fondo y las vistas previas desde el sitio compilado, ejecuta `npm run previews` con el servidor de vista previa en el puerto 4325. Vuelve a compilar para incluir la nueva tarjeta de enlace en `dist`.
