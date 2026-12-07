import { TOKEN_KEY } from '../api/api.js';

const USER_KEY = 'cyt_usuario';

// Guarda el token y SOLO datos no sensibles del usuario (nunca la contraseña)
export function guardarSesion(token, user) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify({ name: user.name, role: user.role }));
}

// Devuelve { name, role } o null si no hay sesión
export function getUsuario() {
  if (!localStorage.getItem(TOKEN_KEY)) return null;
  try {
    return JSON.parse(localStorage.getItem(USER_KEY));
  } catch {
    return null;
  }
}

export function esAdmin() {
  return getUsuario()?.role === 'admin';
}

// Cerrar sesión = borrar token y usuario del navegador
export function cerrarSesion() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}
