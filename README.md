# News Explorer — Proyecto final de TripleTen (front-end)

## Descripción

News Explorer es una aplicación en React para buscar noticias sobre cualquier tema.
Busca en [News API](https://newsapi.org) los artículos de los últimos 7 días que
contienen la palabra clave y los muestra en tarjetas. Los usuarios que inician sesión
pueden guardar artículos y verlos en la página "Artículos guardados".

## Funcionalidad

- Búsqueda de noticias con validación del formulario ("Por favor, introduzca una palabra clave").
- Preloader mientras llega la respuesta, mensaje "No se ha encontrado nada" y mensaje de error
  si la solicitud falla.
- Tarjetas de tres en tres con el botón "Mostrar más"; en pantallas pequeñas pasan a la
  siguiente fila.
- La última búsqueda se guarda en localStorage y vuelve a aparecer al abrir la página otra vez.
- Ventanas modales de registro e inicio de sesión que se cierran con la cruz, con un clic en
  la superposición o con la tecla Esc.
- Guardar y eliminar artículos (icono azul cuando está guardado). Sin sesión, el icono está
  inactivo y muestra "Inicia sesión para guardar artículos".
- Página protegida `/saved-news` con el número de artículos guardados y sus palabras clave.
- Diseño adaptable de 320 px a 1440 px, con menú móvil.

> Versión solo front-end: el registro, el inicio de sesión y el endpoint `/articles` están
> simulados en `src/utils/auth.js` y `src/utils/MainApi.js` con promesas y localStorage, para
> que la aplicación funcione sin servidor propio.

## Tecnologías

- React 19, Vite y React Router
- Hooks (`useState`, `useEffect`, `useContext`, `useCallback`) y un hook propio
  `useFormWithValidation`
- Solicitudes con `fetch()` (sin librerías externas) en `src/utils/NewsApi.js`
- CSS con metodología BEM, Flexbox y Grid, fuentes conectadas con `@font-face` (WOFF/WOFF2)
  y normalize.css
- Oxlint para revisar el código

## Cómo ejecutarlo

1. Regístrate en [newsapi.org](https://newsapi.org) y copia tu clave.
2. Copia `.env.example` como `.env` y pon tu clave en `VITE_NEWS_API_KEY`.
3. Instala y arranca:

```bash
npm install
npm run dev
```

La versión gratuita de News API solo funciona desde `localhost`. En el sitio publicado las
solicitudes pasan por el proxy de TripleTen (`https://nomoreparties.co/news/v2`); esto se
cambia solo en `src/utils/constants.js`.

## Despliegue

```bash
npm run deploy
```

Publica la carpeta `dist` en GitHub Pages.

**Sitio publicado:** https://leninaguitech.github.io/news-explorer-frontend/

## Diseño

[Figma — News Explorer](https://www.figma.com/design/J4KquU6h9U8eoDeOSaBPKW/Tu-proyecto-final-ESP?node-id=0-1&p=f&t=LoOzYDFDGwCPG7Bo-0)
