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
