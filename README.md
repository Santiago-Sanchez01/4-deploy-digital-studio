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

## Identidad y localización

La experiencia pública y la página 404 están en español, sin selector de idiomas. `Logo` admite `compact` para mostrar `4.` en interfaces pequeñas. `src/app/icon.svg` usa una variante vectorial compacta sin depender de fuentes externas. Se conservan la paleta, las fuentes y los componentes de la primera iteración.

## Contact Experience V1 · /contacto

La portada anterior se conserva y su CTA abre la nueva landing. El formulario tiene validación compartida por cliente y servidor. Los datos se mantienen durante un error, no se guardan en el navegador y solo se reenvían a Formspree cuando el servidor y el proveedor confirman. El endpoint no se publica en el bundle. El correo y el perfil de Instagram siguen disponibles sin Formspree.

### Alta de Formspree y activación en Vercel

1. Entrar a [Formspree](https://formspree.io/forms) con la cuenta del estudio. Crear un formulario nuevo, confirmar `4deploy.studio@gmail.com` como destinatario de las notificaciones y verificarlo si Formspree solicita confirmación. No configurar una regla que cambie el destinatario ni compartir contraseñas o códigos.
2. Copiar el endpoint `https://formspree.io/f/ID` del panel. En local guardarlo como `FORMSPREE_ENDPOINT` en `.env.local`; en Vercel, Project Settings → Environment Variables → `FORMSPREE_ENDPOINT` para el entorno elegido. Redesplegar después de guardar. No usar `NEXT_PUBLIC_`.
3. Si existe protección de dominio en el panel de Formspree, permitir los dominios exactos que van a enviar consultas y volver a probar. Ante desafíos interactivos incompatibles con envío desde servidor, verificar la configuración del proveedor sin desproteger el sitio. La ruta no promete entrega si falta la configuración.
4. Desde el link publicado, mandar una única consulta sintética con un correo de prueba propio (no inventar uno ajeno). Confirmar el registro en Formspree, que llegue al buzón del estudio y que «Responder» use el correo de prueba. El campo `email` configura el [Reply-To de Formspree](https://help.formspree.io/articles/building-your-form/email-reply-to-address). Repetir desde el navegador de Instagram en iPhone y Android cuando haya dispositivos disponibles.
5. Compartir `https://4-deploy-digital-studio.vercel.app/contacto` solo después de verificar el paso anterior. Mientras tanto, el enlace alternativo de mensajes de Instagram sigue disponible.

### Límites técnicos

- Zod valida en navegador y servidor. La ruta limita el cuerpo, restringe el endpoint y no registra mensajes ni correos. El campo trampa antispam y la protección del proveedor no reemplazan el control operativo posterior de spam.
- La doble pulsación se bloquea en el formulario. Hay protección de reintento breve en cada instancia de servidor; no garantiza deduplicación global entre instancias ante caídas de red. No se agrega una base de datos para este lanzamiento.
- El aviso de privacidad explica la finalidad y el uso de Formspree. No enviar datos sensibles.
- Arte orbital SVG local y tipografías Inter y Space Grotesk autohospedadas (OFL incluidas). No se añadieron video, Motion ni una capa 3D.
- QA local: `npm test`. Los tests simulan al proveedor y no envían correos.
