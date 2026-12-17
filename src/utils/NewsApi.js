import {
  NEWS_API_BASE_URL,
  NEWS_API_KEY,
  NEWS_PAGE_SIZE,
  SEARCH_PERIOD_DAYS,
} from './constants';

// Convierte una fecha al formato AAAA-MM-DD que pide News API.
function toApiDate(date) {
  return date.toISOString().slice(0, 10);
}

function checkResponse(res) {
  if (res.ok) {
    return res.json();
  }
  return Promise.reject(new Error(`Error: ${res.status}`));
}

// Busca las noticias de los últimos 7 días que contienen la palabra clave.
export function getNews(keyword) {
  const to = new Date();
  const from = new Date();
  from.setDate(to.getDate() - SEARCH_PERIOD_DAYS);

  const params = new URLSearchParams({
    q: keyword,
    apiKey: NEWS_API_KEY,
    from: toApiDate(from),
    to: toApiDate(to),
    pageSize: NEWS_PAGE_SIZE,
  });

  return fetch(`${NEWS_API_BASE_URL}/everything?${params}`).then(checkResponse);
}

// Deja cada artículo con los campos que usan las tarjetas
// y quita los que News API marca como eliminados.
export function normalizeArticles(articles) {
  return articles
    .filter((article) => article.title && article.title !== '[Removed]' && article.url)
    .map((article) => ({
      title: article.title,
      text: article.description ?? '',
      date: article.publishedAt,
      source: article.source?.name ?? '',
      link: article.url,
      image: article.urlToImage ?? '',
    }));
}
