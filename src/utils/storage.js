// Lectura y escritura segura en localStorage (puede fallar o venir vacío).
export function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Si el navegador no deja guardar, la aplicación sigue funcionando sin almacenamiento.
  }
}

export function removeStorage(key) {
  try {
    localStorage.removeItem(key);
  } catch {
    // Nada que hacer: no había almacenamiento disponible.
  }
}
