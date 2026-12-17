// GitHub Pages no conoce las rutas de React Router: si alguien abre /saved-news
// directamente, sirve 404.html. Copiamos index.html para que la aplicación cargue igual.
import { copyFileSync } from 'node:fs';

copyFileSync('dist/index.html', 'dist/404.html');
