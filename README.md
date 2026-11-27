# César Apcho · Portafolio académico

El sitio reúne proyectos públicos de ciencia de datos, inteligencia artificial y prototipado en la Universidad Peruana Cayetano Heredia. Incluye vista para reclutadores y CV académicos en español e inglés.

- [Portafolio](https://cesarapcho.github.io/)
- [Vista para reclutadores](https://cesarapcho.github.io/?lang=es&view=cv)
- [CV en español](https://cesarapcho.github.io/cv-cesar-apcho-es.pdf)
- [CV en inglés](https://cesarapcho.github.io/cv-cesar-apcho-en.pdf)

## Desarrollo

Usa Node.js 24. Ejecuta `npm ci` para instalar dependencias, `npm run dev` para abrir el sitio localmente y `npm run build` para compilar el sitio estático en `dist/`.

Los textos bilingües, fuentes de proyectos y habilidades están en `src/content.ts`. Al actualizar el perfil, revisa también ambos PDF de `public/`. Para añadir una certificación, registra su nombre en ambos idiomas, emisor, fecha y enlace público de verificación. El contacto público apunta al perfil de GitHub.

El flujo en `.github/workflows/deploy.yml` publica el resultado desde `main` en GitHub Pages.
