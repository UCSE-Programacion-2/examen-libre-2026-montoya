import { apiRequest } from '../api/api.js';
import { formatPrice } from '../utils/format.js';
import { cerrarSesion, esAdmin } from '../utils/session.js';

const NOMBRE_RUBRO = { vinoteca: 'Vinoteca', queseria: 'Quesería' };
const NOMBRE_CATEGORIA = {
  'vinos-cava': 'Vinos de Cava & Altura',
  'quesos-artesanales': 'Quesos Artesanales',
  'fiambres-tablas': 'Fiambres & Tablas',
};

const form = document.getElementById('form-producto');
const tbody = document.getElementById('inventario-tbody');
const mensaje = document.getElementById('admin-mensaje');
const contador = document.getElementById('inventario-contador');
const tituloForm = document.getElementById('form-titulo');
const botonGuardar = document.getElementById('boton-guardar');

let productos = []; // productos que se muestran en la tabla
let idEditando = null; // null = estoy creando; con un id = estoy editando ese producto

function mostrarMensaje(texto, tipo) {
  mensaje.textContent = texto;
  mensaje.className = `form-mensaje form-mensaje-${tipo}`;
}

// Errores de la API: 401 = sesión vencida, 403 = sin permiso, el resto muestra el mensaje del backend
function manejarError(error) {
  if (error.status === 401) {
    cerrarSesion();
    mostrarMensaje('Tu sesión venció. Volvé a ingresar como administrador.', 'error');
    setTimeout(() => {
      window.location.href = 'auth.html';
    }, 2000);
  } else if (error.status === 403) {
    mostrarMensaje('No tenés permisos de administrador.', 'error');
  } else {
    mostrarMensaje(error.message, 'error');
  }
}

// ---------- LISTAR ----------

function crearCelda(etiqueta, texto, clase) {
  const celda = document.createElement(etiqueta);
  celda.textContent = texto;
  if (clase) celda.className = clase;
  return celda;
}

function crearBoton(texto, clase, accion, producto) {
  const boton = document.createElement('button');
  boton.type = 'button';
  boton.className = `btn ${clase}`;
  boton.textContent = texto;
  boton.dataset.accion = accion; // "editar" o "eliminar"
  boton.dataset.id = producto._id;
  boton.setAttribute('aria-label', `${texto} ${producto.name}`);
  return boton;
}

function crearFila(producto) {
  const fila = document.createElement('tr');

  const nombre = crearCelda('th', producto.name);
  nombre.scope = 'row';

  const rubro = document.createElement('td');
  const badge = crearCelda('span', NOMBRE_RUBRO[producto.rubro], `badge badge-${producto.rubro}`);
  rubro.append(badge);

  // Stock bajo (10 o menos) se marca en rojo
  const stockBajo = producto.stock <= 10;
  const stock = crearCelda(
    'td',
    stockBajo ? `${producto.stock} (bajo)` : String(producto.stock),
    stockBajo ? 'numero stock-bajo' : 'numero',
  );

  const acciones = document.createElement('td');
  const contenedor = document.createElement('div');
  contenedor.className = 'tabla-acciones';
  contenedor.append(
    crearBoton('Editar', 'btn-secondary', 'editar', producto),
    crearBoton('Eliminar', 'btn-peligro', 'eliminar', producto),
  );
  acciones.append(contenedor);

  fila.append(
    nombre,
    rubro,
    crearCelda('td', NOMBRE_CATEGORIA[producto.category]),
    crearCelda('td', formatPrice(producto.price), 'numero'),
    stock,
    acciones,
  );
  return fila;
}

async function cargarProductos() {
  try {
    const { items } = await apiRequest('/products');
    productos = items;
    tbody.replaceChildren(...productos.map((producto) => crearFila(producto)));
    contador.textContent = `${productos.length} productos en total`;
  } catch (error) {
    manejarError(error);
  }
}

// ---------- CREAR / EDITAR ----------

function modoCrear() {
  idEditando = null;
  tituloForm.textContent = 'Crear producto';
  botonGuardar.textContent = 'Guardar producto';
}

function modoEditar(producto) {
  idEditando = producto._id;
  tituloForm.textContent = `Editando: ${producto.name}`;
  botonGuardar.textContent = 'Guardar cambios';

  // Completa cada campo del formulario con el dato del producto (mismo "name" que en la API)
  for (const campo of form.elements) {
    if (campo.name && producto[campo.name] !== undefined) {
      campo.value = producto[campo.name];
    }
  }

  form.scrollIntoView({ behavior: 'smooth' });
  form.elements.name.focus();
}

form.addEventListener('submit', async (evento) => {
  evento.preventDefault();

  const datos = Object.fromEntries(new FormData(form));
  datos.price = Number(datos.price); // los inputs siempre devuelven texto
  datos.stock = Number(datos.stock);
  if (!datos.image) delete datos.image; // sin imagen → el backend usa la de respaldo

  botonGuardar.disabled = true;
  try {
    if (idEditando) {
      await apiRequest(`/products/${idEditando}`, { method: 'PUT', body: JSON.stringify(datos) });
      mostrarMensaje(`✓ "${datos.name}" se actualizó.`, 'exito');
    } else {
      await apiRequest('/products', { method: 'POST', body: JSON.stringify(datos) });
      mostrarMensaje(`✓ "${datos.name}" se creó.`, 'exito');
    }
    form.reset(); // dispara el evento "reset" → vuelve a modo crear
    await cargarProductos(); // refresca la tabla
  } catch (error) {
    manejarError(error); // ej. 400 con el detalle de la validación
  } finally {
    botonGuardar.disabled = false;
  }
});

// "Cancelar" limpia el formulario y sale del modo edición
form.addEventListener('reset', modoCrear);

// ---------- EDITAR / ELIMINAR desde la tabla ----------

tbody.addEventListener('click', async (evento) => {
  const boton = evento.target.closest('button[data-accion]');
  if (!boton) return;

  const producto = productos.find((item) => item._id === boton.dataset.id);
  if (!producto) return;

  if (boton.dataset.accion === 'editar') {
    modoEditar(producto);
    return;
  }

  // Eliminar con confirmación previa
  // eslint-disable-next-line no-alert -- la consigna pide confirmación antes de borrar
  const confirmado = window.confirm(
    `¿Eliminar "${producto.name}"? Esta acción no se puede deshacer.`,
  );
  if (!confirmado) return;

  try {
    await apiRequest(`/products/${producto._id}`, { method: 'DELETE' });
    mostrarMensaje(`✓ "${producto.name}" se eliminó.`, 'exito');
    if (idEditando === producto._id) form.reset();
    await cargarProductos();
  } catch (error) {
    manejarError(error);
  }
});

// ---------- INICIO: proteger la página ----------

if (esAdmin()) {
  document.getElementById('admin-panel').hidden = false;
  modoCrear();
  cargarProductos();
} else {
  document.getElementById('admin-restringido').hidden = false;
}
