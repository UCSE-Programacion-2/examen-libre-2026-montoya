import { apiRequest } from '../api/api.js';
import { crearTarjetaProducto } from '../components/productCard.js';
import { actualizarContador, addToCart } from '../utils/cart-storage.js';
import { mostrarToast } from '../utils/toast.js';

const form = document.querySelector('.filtros');
const grid = document.querySelector('#productos-grid');
const estado = document.querySelector('#catalogo-estado');

// Guardamos los productos mostrados para encontrarlos por id al tocar "Agregar"
let productosPorId = new Map();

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

    // Guardamos cada producto con su _id como clave: { "6b16...": {producto}, ... }
    productosPorId = new Map(items.map((producto) => [producto._id, producto]));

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

// Delegación de eventos: UN solo listener en la grilla para todos los botones "Agregar"
grid.addEventListener('click', (evento) => {
  // closest busca el botón aunque se haya tocado el texto de adentro
  const boton = evento.target.closest('button[data-id]');
  if (!boton) return; // se tocó otra cosa de la tarjeta

  const producto = productosPorId.get(boton.dataset.id);
  if (!producto) return;

  const agregado = addToCart(producto, 1);
  mostrarToast(
    agregado
      ? `✓ ${producto.name} se agregó al carrito`
      : `Ya tenés en el carrito todo el stock de ${producto.name}`,
  );
});

// Muestra en el header la cantidad de productos del carrito
actualizarContador();

// Primera carga al abrir la página
cargarProductos();
