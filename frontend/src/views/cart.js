import {
  calcularTotales,
  cambiarCantidad,
  eliminarDelCarrito,
  getCart,
  vaciarCarrito,
} from '../utils/cart-storage.js';
import { formatPrice, imagenDeRespaldo } from '../utils/format.js';

const NOMBRE_RUBRO = { vinoteca: 'Vinoteca', queseria: 'Quesería' };
const $ = (id) => document.getElementById(id);

const lista = $('carrito-lista');
const formCheckout = $('form-checkout');

function crear(etiqueta, clase, texto) {
  const elemento = document.createElement(etiqueta);
  if (clase) elemento.className = clase;
  if (texto !== undefined) elemento.textContent = texto;
  return elemento;
}

function crearBoton(texto, accion, item, etiquetaAccesible) {
  const boton = crear('button', null, texto);
  boton.type = 'button';
  boton.dataset.accion = accion;
  boton.dataset.id = item.id;
  boton.setAttribute('aria-label', etiquetaAccesible);
  return boton;
}

// Un ítem del carrito: foto, datos, +/−, subtotal y eliminar
function crearItem(item) {
  const img = document.createElement('img');
  img.className = 'carrito-item-img';
  img.src = item.image || imagenDeRespaldo(item.category);
  img.alt = '';
  img.width = 72;
  img.height = 72;
  img.addEventListener(
    'error',
    () => {
      img.src = imagenDeRespaldo(item.category);
    },
    { once: true },
  );

  const info = crear('div', 'carrito-item-info');
  info.append(
    crear('span', `badge badge-${item.rubro}`, NOMBRE_RUBRO[item.rubro] ?? item.rubro),
    crear('h3', null, item.name),
    crear('p', null, `Precio unitario: ${formatPrice(item.price)}`),
  );

  const restar = crearBoton('−', 'restar', item, `Quitar una unidad de ${item.name}`);
  restar.disabled = item.cantidad <= 1;
  const cantidad = crear('output', null, String(item.cantidad));
  cantidad.setAttribute('aria-label', `Cantidad de ${item.name}`);
  const sumar = crearBoton('+', 'sumar', item, `Sumar una unidad de ${item.name}`);
  sumar.disabled = item.cantidad >= item.stock; // respeta el stock

  const control = crear('div', 'cantidad-control');
  control.append(restar, cantidad, sumar);

  const eliminar = crearBoton('🗑 Eliminar', 'eliminar', item, `Eliminar ${item.name} del carrito`);
  eliminar.className = 'btn-eliminar';

  const controles = crear('div', 'carrito-item-controles');
  controles.append(control, crear('p', 'price', formatPrice(item.price * item.cantidad)), eliminar);

  const li = crear('li', 'carrito-item');
  li.append(img, info, controles);
  return li;
}

function mostrarAvisoCombo({ comboActivo, tieneVino, tieneQueseria }) {
  $('combo-activo').hidden = !comboActivo;
  $('combo-pendiente').hidden = comboActivo;

  if (!comboActivo) {
    let texto = 'Sumá un vino y un producto de la quesería para activar el 10% de descuento.';
    if (tieneVino) texto = 'Ya tenés un vino: sumá un queso o fiambre y te descontamos un 10%.';
    if (tieneQueseria)
      texto = 'Ya tenés algo de la quesería: sumá un vino y te descontamos un 10%.';
    $('combo-pendiente-texto').textContent = texto;
  }
}

// Dibuja todo el carrito a partir de lo guardado en localStorage
function render() {
  const cart = getCart();
  const estaVacio = cart.length === 0;

  $('carrito-vacio').hidden = !estaVacio;
  $('carrito-contenido').hidden = estaVacio;
  if (estaVacio) return;

  lista.replaceChildren(...cart.map((item) => crearItem(item)));

  const totales = calcularTotales(cart);
  $('resumen-subtotal').textContent = formatPrice(totales.subtotal);
  $('resumen-descuento').textContent = `−${formatPrice(totales.descuento)}`;
  $('resumen-total').textContent = formatPrice(totales.total);
  mostrarAvisoCombo(totales);
}

// Un solo listener para todos los botones +, − y Eliminar (delegación de eventos)
lista.addEventListener('click', (evento) => {
  const boton = evento.target.closest('button[data-accion]');
  if (!boton) return;

  const { accion, id } = boton.dataset;
  if (accion === 'sumar') cambiarCantidad(id, 1);
  if (accion === 'restar') cambiarCantidad(id, -1);
  if (accion === 'eliminar') eliminarDelCarrito(id);
  render();
});

// La dirección es obligatoria solo si eligió envío a domicilio
function actualizarDireccionObligatoria() {
  $('checkout-direccion').required = formCheckout.elements.entrega.value === 'envio';
}
formCheckout.addEventListener('change', actualizarDireccionObligatoria);
actualizarDireccionObligatoria();

// Checkout simulado: valida, muestra la orden y vacía el carrito
formCheckout.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const mensaje = $('checkout-mensaje');
  const datos = Object.fromEntries(new FormData(formCheckout));
  const nombre = datos.nombre.trim();
  const direccion = datos.direccion.trim();

  if (nombre.length < 3) {
    mensaje.textContent = 'Ingresá tu nombre y apellido.';
    return;
  }
  if (datos.entrega === 'envio' && direccion.length < 5) {
    mensaje.textContent = 'Ingresá la dirección de envío.';
    return;
  }

  const cart = getCart();
  const totales = calcularTotales(cart);
  const numeroOrden = `CT-${Date.now().toString().slice(-6)}`;
  const entrega = datos.entrega === 'envio' ? `Envío a ${direccion}` : 'Retiro en el local';

  $('orden-numero').textContent = `Orden ${numeroOrden} a nombre de ${nombre} · ${entrega}`;
  $('orden-items').replaceChildren(
    ...cart.map((item) =>
      crear(
        'li',
        null,
        `${item.cantidad} × ${item.name} — ${formatPrice(item.price * item.cantidad)}`,
      ),
    ),
  );
  $('orden-total').textContent = totales.comboActivo
    ? `Total con Combo Maridaje Perfecto (−10%): ${formatPrice(totales.total)}`
    : `Total: ${formatPrice(totales.total)}`;

  vaciarCarrito();
  formCheckout.reset();
  mensaje.textContent = '';
  $('carrito-contenido').hidden = true;
  $('orden-confirmada').hidden = false;
  $('orden-confirmada').focus(); // lleva el foco al resumen (accesibilidad)
});

render();
