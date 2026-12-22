# Portfolio — vjimmes2003.uk

Web personal de Víctor Hugo Jiménez Meseguer, levantada en mi propio VPS. Rediseño en React y JSX; migración a TypeScript prevista en un paso separado.

## Panel de servidores Minecraft

El inicio de sesión (arriba a la derecha) da acceso a un panel para administrar servidores de Minecraft:

- Cada usuario autenticado ve sus servidores.
- Según permisos, puede levantarlos, cerrarlos y ver el log del servidor.
- Cada servidor corre en un contenedor Docker (no como servicio de Ubuntu), para limitarlo mejor y poder entrar/salir y redirigir puertos de forma sencilla.

Esta parte se mantiene en la nueva versión del portfolio.

## Desarrollo

React + Vite. `npm install` y `npm run dev` para trabajar en local.

## Rediseño — fase 2 (rama redesign/portfolio-v2)

Se mantiene React 19 + JSX + Vite 6 + React Router 7 sin migrar todavía a TypeScript.
La portada, /proyectos y /soporte comparten componentes y datos independientes de la API.
No se modifica Login.jsx, Dashboard.jsx, Minecraft.jsx, AdminPanel.jsx, api.js, ni sus componentes compartidos.
El resto de rutas existentes y el fallback mantienen su definición original.

### Probar sin desplegar

```bash
npm ci
npm run dev -- --host 127.0.0.1
npm run build
```

Abrir http://127.0.0.1:5173, /soporte, /proyectos y /login.
El login conserva su API original; en local, /api apunta al backend en localhost:5080
según vite.config.js. api.js conserva referencias al dominio de producción: **no ejecutar
acciones del panel contra los servidores reales** en las pruebas del rediseño.
No introducir credenciales reales ni iniciar/detener servidores para validar esta fase.

### Datos de la fase 2 (actualizados en fase 3)

- src/data/profile.js: foto, CV y contactos existentes conservados. Revisar únicamente si cambian los datos.
- WhatsApp y llamadas son números distintos, en formato internacional +34...; los enlaces
  permanecen desactivados hasta completar cada marcador. No usar el número de Bizum.
- src/data/projects.js: sustituir [CAPTURA:id] por rutas de imágenes reales en public/.
  IAEE y LocalHub tienen demo: null hasta confirmar un despliegue funcional.
- src/data/services.js: precios, FAQ y servicios.
- La portada y /proyectos usan el mismo catálogo.
- La fase 3 incorpora fuentes locales, Open Graph por ruta y configuración Docker.
- Antes de mezclar con main: revisión de Víctor y comprobación del login con backend de pruebas.

## Rediseño — fase 3

Inter y Space Grotesk se cargan localmente (WOFF2 latino; licencias SIL OFL en public/fonts).
No hay dependencias nuevas. El cursor-following preview solo funciona con capturas reales,
ratón, pantalla de al menos 1000 px y sin preferencia de movimiento reducido; no tapa texto
ni enlaces y no aparece en /soporte.

Añade las capturas a public/assets/projects/ (crea la carpeta si es necesario), preferiblemente
WebP 1280x720, y sustituye los marcadores screenshot en src/data/projects.js por rutas
como /assets/projects/iaee.webp. IAEE y LocalHub tienen demo: null y estado En restauración.
La foto, el CV y los contactos actuales de src/data/profile.js se conservan.

### Build y vista previa (solo local)

```bash
npm ci
npm run build
npm run preview -- --host 127.0.0.1
```

El build incluye index.html y soporte/index.html con Open Graph distinto y dos imágenes
PNG 1200×630. La verificación de vistas previas reales de WhatsApp se reserva para fase 4.

Para probar el contenedor estático de forma aislada en local (opcional):

```bash
docker compose build
docker compose up -d
# http://127.0.0.1:8088
docker compose down
```

La imagen no contiene el backend Minecraft. En producción, el Nginx/Cloudflare existente
debe mantener el enrutado /api al backend actual antes de enviar el resto al nuevo contenedor.
El contenedor devuelve 503 a /api cuando se prueba solo: evita presentar HTML como respuesta
de autenticación. No cambiar el proxy de producción hasta que Víctor apruebe fase 4.
No introducir credenciales reales ni ejecutar operaciones del panel en esta prueba.

## Revisión visual — fase 3.1

La portada utiliza el naranja como llamada principal, un hero con rejilla y retrato integrado,
una cinta estática de tecnologías y secciones numeradas. CabePDF, QuéLeQueda e IAEE quedan
destacados; los demás proyectos comparten una cuadrícula bento en escritorio y una cuadrícula
normal en móvil. El catálogo y sus estados no se modifican.

El revelado de sección es una mejora progresiva: no oculta contenido antes de que JavaScript
esté disponible, se activa una sola vez por sección y se desactiva con movimiento reducido.
El cursor preview conserva su zona de imagen y solo se activa en escritorio con capturas reales.
En /soporte no se introduce ninguna animación ni transición. Los precios, contactos y rutas
del panel se conservan. No se añaden dependencias.

### Fase 3.2 — ficha de producto y retrato con profundidad

El hero de inicio se presenta como ficha profesional con variantes Full Stack, IA y datos y Soporte técnico. Las dos primeras enlazan al correo con un asunto específico; la tercera abre `/soporte`. No hay compra, pago, opiniones, disponibilidad artificial ni seguimiento de visitantes.

El retrato utiliza WebGL propio con un mapa de profundidad artístico de 8 bits, dibujado sobre la silueta de la fotografía real: fondo oscuro, torso intermedio, cabeza y nariz claras. No es una reconstrucción 3D ni un mapa métrico. El cursor modula la profundidad con un desplazamiento máximo de 20 píxeles CSS. En móviles compatibles se puede activar explícitamente el sensor de orientación (requiere HTTPS o contexto local seguro y, en ciertos navegadores, permiso). No hay bucle de render permanente; el lienzo se actualiza al recibir entradas o cambiar el tamaño. Sin WebGL, mapa válido o preferencia de movimiento, queda la fotografía original. No se envían datos de sensores a ningún servidor.

Para actualizar la fotografía sin tocar React:
1. Sustituye `public/assets/victor-hugo.jpg`.
2. Sustituye `public/assets/victor-hugo-depth.png` por un mapa de escala de grises **alineado exactamente** con la nueva foto y de sus mismas dimensiones. Blanco = cercano, negro = lejano. No reutilices el mapa anterior con una foto distinta.
3. Si no tienes todavía el nuevo mapa, elimina el PNG anterior: el retrato se mantiene estático. Comprueba el encuadre y los permisos en escritorio y móvil.

La página de soporte y los archivos protegidos de autenticación y panel quedan sin cambios.
