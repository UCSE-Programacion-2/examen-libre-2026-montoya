import { contarUnidades } from '../utils/cart-storage.js';
import { cerrarSesion, getUsuario } from '../utils/session.js';

// Nombre del archivo actual, para marcar el link con aria-current="page"
const paginaActual = window.location.pathname.split('/').pop() || 'index.html';

function crearItemLink(texto, href) {
  const li = document.createElement('li');
  const link = document.createElement('a');
  link.className = 'nav-link';
  link.href = href;
  link.textContent = texto;
  if (href === paginaActual) link.setAttribute('aria-current', 'page');
  li.append(link);
  return li;
}

function crearItemCarrito() {
  const li = crearItemLink('Carrito', 'carrito.html');
  const contador = document.createElement('span');
  contador.className = 'cart-count';
  contador.textContent = String(contarUnidades());
  const textoLector = document.createElement('span');
  textoLector.className = 'sr-only';
  textoLector.textContent = 'productos';
  li.firstChild.append(' ', contador, ' ', textoLector);
  return li;
}

// Arma el menú según quién esté navegando: visitante, user o admin
export function renderNavbar() {
  const lista = document.querySelector('.nav-list');
  if (!lista) return;

  const usuario = getUsuario();
  const items = [crearItemLink('Catálogo', 'index.html'), crearItemCarrito()];

  if (usuario?.role === 'admin') {
    items.push(crearItemLink('Backoffice Admin', 'admin.html'));
  }

  if (usuario) {
    const saludo = document.createElement('li');
    saludo.className = 'nav-saludo';
    saludo.textContent = `Hola, ${usuario.name.split(' ')[0]}`;

    const botonSalir = document.createElement('button');
    botonSalir.type = 'button';
    botonSalir.className = 'nav-link nav-boton';
    botonSalir.textContent = 'Cerrar sesión';
    botonSalir.addEventListener('click', () => {
      cerrarSesion();
      window.location.href = 'index.html';
    });
    const liSalir = document.createElement('li');
    liSalir.append(botonSalir);

    items.push(saludo, liSalir);
  } else {
    items.push(crearItemLink('Ingresar / Registrarse', 'auth.html'));
  }

  lista.replaceChildren(...items);
}

// Se dibuja apenas se carga el módulo en cualquier página
renderNavbar();
