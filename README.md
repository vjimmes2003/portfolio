# Portfolio — vjimmes2003.uk

Web personal de Víctor Hugo Jiménez Meseguer, levantada en mi propio VPS. Está en proceso de rehacerse con React y TypeScript.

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

### Datos pendientes (sin inventar)

- src/data/profile.js: sustituir [FOTO], [CV_PDF], [CORREO], [WHATSAPP] y [LLAMADAS].
- WhatsApp y llamadas son números distintos, en formato internacional +34...; los enlaces
  permanecen desactivados hasta completar cada marcador. No usar el número de Bizum.
- src/data/projects.js: sustituir [CAPTURA:id] por rutas de imágenes reales en public/.
  IAEE y LocalHub tienen demo: null hasta confirmar un despliegue funcional.
- src/data/services.js: precios, FAQ y servicios.
- La portada y /proyectos usan el mismo catálogo.
- Las fuentes definitivas, imágenes optimizadas, Open Graph por ruta y Docker quedan para fase 3.
- Antes de mezclar con main: revisión de Víctor y comprobación del login con backend de pruebas.
