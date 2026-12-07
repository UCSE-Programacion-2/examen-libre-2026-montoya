import { apiRequest } from '../api/api.js';
import { crearTarjetaProducto } from '../components/productCard.js';
import { actualizarContador } from '../utils/cart-storage.js';

const form = document.querySelector('.filtros');
const grid = document.querySelector('#productos-grid');
const estado = document.querySelector('#catalogo-estado');

// Muestra un mensaje de estado: 'cargando', 'vacio' o 'error' (este último con botón Reintentar)
function mostrarEstado(tipo, mensaje) {
  grid.replaceChildren(); // vacía la grilla
  estado.className = `catalogo-estado catalogo-estado-${tipo}`;

  const texto = document.createElement('p');
  texto.textContent = mensaje;
  estado.replaceChildren(texto);

  if (tipo === 'error') {
    const botonReintentar = document.createElement('button');
    botonReintentar.type = 'button';
    botonReintentar.className = 'btn btn-primary';
    botonReintentar.textContent = 'Reintentar';
    botonReintentar.addEventListener('click', cargarProductos);
    estado.append(botonReintentar);
  }

  estado.hidden = false;
}

function ocultarEstado() {
  estado.hidden = true;
  estado.replaceChildren();
}

// Arma "?rubro=vinoteca&q=quebrada" solo con los filtros que tienen valor
function armarQuery() {
  const params = new URLSearchParams();
  for (const [clave, valor] of new FormData(form)) {
    const limpio = String(valor).trim();
    if (limpio) params.set(clave, limpio);
  }
  const query = params.toString();
  return query ? `?${query}` : '';
}

async function cargarProductos() {
  mostrarEstado('cargando', 'Cargando productos…');
  grid.setAttribute('aria-busy', 'true');

  try {
    const { items } = await apiRequest(`/products${armarQuery()}`);

    if (items.length === 0) {
      mostrarEstado('vacio', 'No encontramos productos con esos filtros. Probá con otra búsqueda.');
      return;
    }

    ocultarEstado();
    grid.replaceChildren(...items.map((producto) => crearTarjetaProducto(producto)));
  } catch (error) {
    mostrarEstado('error', `No pudimos cargar el catálogo. ${error.message}`);
  } finally {
    grid.removeAttribute('aria-busy');
  }
}

// "Filtrar": evitamos que el form recargue la página y consultamos la API
form.addEventListener('submit', (evento) => {
  evento.preventDefault();
  cargarProductos();
});

// "Limpiar" (type=reset): esperamos a que los campos se vacíen y volvemos a cargar todo
form.addEventListener('reset', () => {
  setTimeout(cargarProductos);
});

// Al cambiar Categoría o Rubro se filtra automáticamente, sin tocar "Filtrar"
form.addEventListener('change', () => {
  cargarProductos();
});

// Muestra en el header la cantidad de productos del carrito
actualizarContador();

// Primera carga al abrir la página
cargarProductos();
