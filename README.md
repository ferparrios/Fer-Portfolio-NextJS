# Portafolio de Fernando Paredes Rios

Sitio en español, inglés y francés con Next.js 16 (Pages Router), React 19, TypeScript y Tailwind CSS 4.

## Desarrollo local

Con Node.js 24 y npm 10 o posterior, ejecuta lo siguiente.

```sh
nvm use
npm ci
npm run dev
```

Abre [la portada](http://localhost:3000/). Los idiomas se configuran en `next.config.js` y los textos en `i18n/`.

## Validación

Ejecuta `npm run lint`, `npm audit` y `npm run build`. Para revisar el resultado localmente usa `npm start`.

## Contenido

La página principal está en `pages/index.tsx`. Los proyectos, contribuciones y habilidades se mantienen en `components/PortfolioContainer`, `components/OpenSourceProjectsContainer` y `components/Skills`.

El formulario de contacto envía mensajes reales a través de FormSubmit.
