// Endpoint /articles simulado para la versión solo front-end.
// Responde con promesas como lo haría un servidor y guarda los artículos de cada usuario en localStorage.
// En una versión full stack: GET /articles, POST /articles y DELETE /articles/:id con fetch().
import { FAKE_SERVER_DELAY_MS, STORAGE_KEYS } from './constants';
import { readStorage, writeStorage } from './storage';

function respond(callback) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        resolve(callback());
      } catch (err) {
        reject(err);
      }
    }, FAKE_SERVER_DELAY_MS);
  });
}

function readAll() {
  return readStorage(STORAGE_KEYS.SAVED_ARTICLES, {});
}

export function getSavedArticles(token) {
  return respond(() => readAll()[token] ?? []);
}

export function saveArticle(token, article) {
  return respond(() => {
    const all = readAll();
    const saved = { ...article, _id: crypto.randomUUID() };
    all[token] = [saved, ...(all[token] ?? [])];
    writeStorage(STORAGE_KEYS.SAVED_ARTICLES, all);
    return saved;
  });
}

export function deleteArticle(token, articleId) {
  return respond(() => {
    const all = readAll();
    all[token] = (all[token] ?? []).filter((article) => article._id !== articleId);
    writeStorage(STORAGE_KEYS.SAVED_ARTICLES, all);
    return { _id: articleId };
  });
}
