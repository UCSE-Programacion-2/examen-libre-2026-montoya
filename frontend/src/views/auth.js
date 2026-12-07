import { apiRequest } from '../api/api.js';
import { getUsuario, guardarSesion } from '../utils/session.js';

const formLogin = document.getElementById('form-login');
const formRegistro = document.getElementById('form-registro');
const mensajeLogin = document.getElementById('login-mensaje');
const mensajeRegistro = document.getElementById('registro-mensaje');

function mostrarMensaje(elemento, texto, tipo) {
  elemento.textContent = texto;
  elemento.className = `form-mensaje form-mensaje-${tipo}`;
}

// El admin va directo al backoffice; el resto, al catálogo
function redirigirSegunRol(usuario) {
  window.location.href = usuario.role === 'admin' ? 'admin.html' : 'index.html';
}

async function iniciarSesion(email, password) {
  const { token, user } = await apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  guardarSesion(token, user);
  return user;
}

formLogin.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  const datos = Object.fromEntries(new FormData(formLogin));
  const boton = formLogin.querySelector('button[type="submit"]');

  boton.disabled = true; // evita doble envío
  mostrarMensaje(mensajeLogin, 'Ingresando…', 'info');

  try {
    const user = await iniciarSesion(datos.email.trim(), datos.password);
    mostrarMensaje(mensajeLogin, `¡Hola, ${user.name}! Te estamos redirigiendo…`, 'exito');
    setTimeout(() => redirigirSegunRol(user), 800);
  } catch (error) {
    // Ej: "Email o contraseña incorrectos" (viene del backend)
    mostrarMensaje(mensajeLogin, error.message, 'error');
    boton.disabled = false;
  }
});

formRegistro.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  const datos = Object.fromEntries(new FormData(formRegistro));
  const nombre = datos.name.trim();

  // Validación extra en el cliente (las básicas las hace HTML5: required, type=email, minlength)
  if (nombre.length < 2) {
    mostrarMensaje(mensajeRegistro, 'El nombre debe tener al menos 2 letras.', 'error');
    return;
  }

  const boton = formRegistro.querySelector('button[type="submit"]');
  boton.disabled = true;
  mostrarMensaje(mensajeRegistro, 'Creando tu cuenta…', 'info');

  try {
    await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name: nombre, email: datos.email.trim(), password: datos.password }),
    });
    // Registro OK → iniciamos sesión automáticamente con los mismos datos
    const user = await iniciarSesion(datos.email.trim(), datos.password);
    mostrarMensaje(mensajeRegistro, `¡Bienvenida/o, ${user.name}! Tu cuenta está lista.`, 'exito');
    setTimeout(() => redirigirSegunRol(user), 800);
  } catch (error) {
    // Ej: "Ya existe una cuenta con ese email" (409)
    mostrarMensaje(mensajeRegistro, error.message, 'error');
    boton.disabled = false;
  }
});

// Si ya hay sesión, lo avisamos arriba del login
const usuario = getUsuario();
if (usuario) {
  mostrarMensaje(mensajeLogin, `Ya iniciaste sesión como ${usuario.name}.`, 'info');
}
