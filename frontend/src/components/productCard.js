import { formatPrice, imagenDeRespaldo } from '../utils/format.js';

const NOMBRE_RUBRO = { vinoteca: 'Vinoteca', queseria: 'Quesería' };

// Crea un elemento con clase y texto.
// textContent nunca interpreta HTML: si un nombre trae "<script>", se muestra como texto (evita XSS)
function crear(etiqueta, clase, texto) {
  const elemento = document.createElement(etiqueta);
  if (clase) elemento.className = clase;
  if (texto !== undefined) elemento.textContent = texto;
  return elemento;
}

// Devuelve un <li> con la tarjeta completa de un producto (misma estructura que la Etapa 1)
export function crearTarjetaProducto(producto) {
  // Imagen, con respaldo si no carga
  const contenedorImg = crear('div', 'product-img');
  const img = document.createElement('img');
  img.src = producto.image || imagenDeRespaldo(producto.category);
  img.alt = producto.name;
  img.width = 150;
  img.height = 150;
  img.loading = 'lazy';
  img.addEventListener(
    'error',
    () => {
      img.src = imagenDeRespaldo(producto.category);
    },
    { once: true }, // once: si el respaldo también fallara, no entra en un bucle infinito
  );
  contenedorImg.append(img);

  // Textos
  const badge = crear(
    'span',
    `badge badge-${producto.rubro}`,
    NOMBRE_RUBRO[producto.rubro] ?? producto.rubro,
  );
  const titulo = crear('h3', 'product-title', producto.name);
  const meta = crear('p', 'product-meta', `${producto.origen} · ${producto.graduacionOMaduracion}`);
  const maridaje = crear('p', 'product-maridaje', `Ideal con: ${producto.maridajeSugerido}`);

  // Precio y botones
  const precio = crear('p', 'price', formatPrice(producto.price));

  const linkDetalle = crear('a', 'btn btn-secondary', 'Ver detalle');
  linkDetalle.href = `detalle.html?id=${encodeURIComponent(producto._id)}`;
  linkDetalle.setAttribute('aria-label', `Ver detalle de ${producto.name}`);

  const botonAgregar = crear('button', 'btn btn-primary', 'Agregar al carrito');
  botonAgregar.type = 'button';
  botonAgregar.dataset.id = producto._id; // el carrito lo usa en el Issue #20
  botonAgregar.setAttribute('aria-label', `Agregar ${producto.name} al carrito`);
  if (producto.stock === 0) {
    botonAgregar.disabled = true;
    botonAgregar.textContent = 'Sin stock';
  }

  const acciones = crear('div', 'product-actions');
  acciones.append(linkDetalle, botonAgregar);

  const footer = crear('div', 'product-footer');
  footer.append(precio, acciones);

  const cuerpo = crear('div', 'card-body');
  cuerpo.append(badge, titulo, meta, maridaje, footer);

  const tarjeta = crear('article', 'card product-card');
  tarjeta.append(contenedorImg, cuerpo);

  const li = document.createElement('li');
  li.append(tarjeta);
  return li;
}
