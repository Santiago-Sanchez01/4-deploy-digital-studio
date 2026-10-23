# 4deploy.

Homepage del estudio, creada con Next.js App Router, TypeScript y Tailwind CSS.

## Desarrollo

Requiere Node.js 20.9 o superior.

```sh
npm install
npm run dev
```

Abrir http://localhost:3000. En PowerShell con scripts deshabilitados, usar `npm.cmd`.

## Comprobaciones

```sh
npm run lint
npm run typecheck
npm run build
```

## Estructura

- `src/app`: layout, metadata, página y estilos globales.
- `src/components`: secciones y componentes reutilizables.
- `src/app/globals.css`: tokens de color, espaciado, responsive y movimiento reducido; expuestos también al tema de Tailwind.

Plus Jakarta Sans y JetBrains Mono se descargan durante la compilación mediante `next/font` y se sirven localmente en producción. La primera compilación requiere acceso a Google Fonts.

Los tres proyectos de la sección Proyectos son conceptos visuales hechos con CSS, identificados como proyectos conceptuales; no representan clientes ni resultados reales. No tienen enlaces a casos de estudio. Sus efectos al pasar el cursor son visuales y no sugieren una acción de navegación.

## Contacto

Copiar `.env.example` a `.env.local` y completar `CONTACT_EMAIL` únicamente con una dirección verificada. Reiniciar el servidor de desarrollo o recompilar producción tras cambiarla: la homepage se genera estáticamente. El valor se valida en `src/config/contact.ts` y se usa como destino `mailto:`.

Sin dirección válida, «Empecemos un proyecto» muestra un aviso accesible de canal en preparación. No se publica un correo inventado ni se simula el envío de una consulta. Confirmar el canal de contacto es un pendiente previo al lanzamiento comercial.

## Identidad y localización

La experiencia pública y la página 404 están en español, sin selector de idiomas. `Logo` admite `compact` para mostrar `4.` en interfaces pequeñas. `src/app/icon.svg` usa una variante vectorial compacta sin depender de fuentes externas. Se conservan la paleta, las fuentes y los componentes de la primera iteración.
