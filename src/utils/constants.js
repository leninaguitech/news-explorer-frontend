// Valores fijos de la aplicación. Todos los nombres van en mayúsculas.

// Clave de News API: se lee del archivo .env (VITE_NEWS_API_KEY) y nunca se escribe en el código.
export const NEWS_API_KEY = import.meta.env.VITE_NEWS_API_KEY ?? '';

// La versión gratuita de News API solo responde a localhost.
// En el sitio publicado se usa el servidor proxy de TripleTen.
export const NEWS_API_BASE_URL = import.meta.env.DEV
  ? 'https://newsapi.org/v2'
  : 'https://nomoreparties.co/news/v2';

export const NEWS_PAGE_SIZE = 100;
export const SEARCH_PERIOD_DAYS = 7;
export const CARDS_PER_PAGE = 3;
export const FAKE_SERVER_DELAY_MS = 300;

export const STORAGE_KEYS = {
  SEARCH: 'news-explorer:search',
  TOKEN: 'news-explorer:token',
  USERS: 'news-explorer:users',
  SAVED_ARTICLES: 'news-explorer:saved-articles',
};

export const MESSAGES = {
  EMPTY_KEYWORD: 'Por favor, introduzca una palabra clave',
  NOTHING_FOUND_TITLE: 'No se ha encontrado nada',
  NOTHING_FOUND_TEXT: 'Lo sentimos, pero no hay nada que coincida con tus términos de búsqueda.',
  REQUEST_ERROR:
    'Lo sentimos, algo ha salido mal durante la solicitud. Es posible que haya un problema de conexión o que el servidor no funcione. Por favor, inténtalo más tarde',
  SIGN_IN_TO_SAVE: 'Inicia sesión para guardar artículos',
  REMOVE_FROM_SAVED: 'Eliminar de guardados',
  EMAIL_TAKEN: 'Este correo electrónico no está disponible',
  WRONG_CREDENTIALS: 'Correo electrónico o contraseña incorrectos',
  NO_SAVED_ARTICLES: 'Todavía no has guardado ningún artículo',
};

export const AUTHOR_GITHUB_URL = 'https://github.com/leninaguitech';
export const TRIPLETEN_URL = 'https://tripleten.com/';
export const NEWS_API_URL = 'https://newsapi.org/';
