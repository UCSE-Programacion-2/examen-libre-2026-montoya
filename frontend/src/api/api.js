// Única dirección del backend en todo el frontend: si cambia, se cambia solo acá
export const API_BASE_URL = 'http://localhost:4000/api';

// Clave con la que se guarda el JWT en localStorage (la usa también el login en el Issue #19)
export const TOKEN_KEY = 'cyt_token';

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

// Wrapper de fetch: arma la URL, agrega headers, manda el token y maneja errores
export async function apiRequest(endpoint, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...options.headers };

  // Si hay sesión iniciada, se agrega el token automáticamente
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(`${API_BASE_URL}${endpoint}`, { ...options, headers });
  } catch {
    // fetch solo falla así si no hay conexión con el servidor
    throw new Error('No se pudo conectar con el servidor. ¿Está encendido el backend?');
  }

  // Algunas respuestas podrían no traer JSON: en ese caso data queda en null
  const data = await res.json().catch(() => null);

  if (!res.ok) {
    // Usamos el mensaje del formato { error: { code, message } } del backend
    const error = new Error(data?.error?.message ?? `Error ${res.status}`);
    error.status = res.status;
    error.code = data?.error?.code;
    throw error;
  }

  return data;
}
