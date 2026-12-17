// Autorización simulada para la versión solo front-end.
// Imita las respuestas de un servidor con promesas; los datos viven en localStorage de este navegador.
// En una versión full stack estas funciones harían fetch() a /signup, /signin y /users/me.
import { FAKE_SERVER_DELAY_MS, MESSAGES, STORAGE_KEYS } from './constants';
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

function getUsers() {
  return readStorage(STORAGE_KEYS.USERS, []);
}

export function register({ email, password, name }) {
  return respond(() => {
    const users = getUsers();
    if (users.some((user) => user.email === email)) {
      throw new Error(MESSAGES.EMAIL_TAKEN);
    }
    const user = { _id: crypto.randomUUID(), email, password, name };
    writeStorage(STORAGE_KEYS.USERS, [...users, user]);
    return { _id: user._id, email, name };
  });
}

export function authorize({ email, password }) {
  return respond(() => {
    const user = getUsers().find((item) => item.email === email && item.password === password);
    if (!user) {
      throw new Error(MESSAGES.WRONG_CREDENTIALS);
    }
    // El "token" es el id del usuario: suficiente para la simulación.
    return { token: user._id };
  });
}

export function checkToken(token) {
  return respond(() => {
    const user = getUsers().find((item) => item._id === token);
    if (!user) {
      throw new Error('Token no válido');
    }
    return { _id: user._id, email: user.email, name: user.name };
  });
}
