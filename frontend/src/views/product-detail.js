import { apiRequest } from '../api/api.js';
import { actualizarContador, addToCart } from '../utils/cart-storage.js';
import { formatPrice, imagenDeRespaldo } from '../utils/format.js';

const NOMBRE_RUBRO = { vinoteca: 'Vinoteca', queseria: 'Quesería' };
const NOMBRE_CATEGORIA = {
  'vinos-cava': 'Vinos de Cava & Altura',
  'quesos-artesanales': 'Quesos Artesanales',
  'fiambres-tablas': 'Fiambres & Tablas',
};
const STICKER = {
  'vinos-cava': '🍷 Vino de altura',
  'quesos-artesanales': '🧀 Queso de autor',
  'fiambres-tablas': '🥓 Para picar',
};

// Atajo para buscar elementos por id
const $ = (id) => document.getElementById(id);

function mostrarError(titulo, mensaje) {
  $('producto-cargando').hidden = true;
  $('producto').hidden = true;
  $('producto-error-titulo').textContent = titulo;
  $('producto-error-mensaje').textContent = mensaje;
  $('producto-error').hidden = false;
  document.title = 'Producto no encontrado — Cava & Tabla';
}

function mostrarProducto(producto) {
  // Imagen con respaldo SVG si no carga
  const img = $('producto-imagen');
  img.src = producto.image || imagenDeRespaldo(producto.category);
  img.alt = producto.name;
  img.addEventListener(
    'error',
    () => {
      img.src = imagenDeRespaldo(producto.category);
    },
    { once: true },
  );

  // Todos los textos con textContent (evita XSS)
  $('producto-sticker').textContent = STICKER[producto.category] ?? '✨ Artesanal';
  const badge = $('producto-rubro');
  badge.className = `badge badge-${producto.rubro}`;
  badge.textContent = NOMBRE_RUBRO[producto.rubro] ?? producto.rubro;
  $('producto-categoria').textContent = NOMBRE_CATEGORIA[producto.category] ?? producto.category;
  $('producto-nombre').textContent = producto.name;
  $('producto-descripcion').textContent = producto.description;
  $('producto-precio').textContent = formatPrice(producto.price);
  $('producto-rubro-texto').textContent = NOMBRE_RUBRO[producto.rubro] ?? producto.rubro;
  $('producto-origen').textContent = producto.origen;
  $('producto-graduacion').textContent = producto.graduacionOMaduracion;
  $('producto-maridaje').textContent = producto.maridajeSugerido;
  $('producto-stock').textContent =
    producto.stock > 0 ? `${producto.stock} unidades` : 'Sin stock por el momento';

  // El aviso del combo invita a sumar un producto del OTRO rubro
  $('producto-combo-texto').textContent =
    producto.rubro === 'vinoteca'
      ? 'Sumalo con un queso o fiambre de la quesería'
      : 'Sumalo con un vino de la vinoteca';

  // Cantidad: entre 1 y el stock disponible
  const cantidad = $('cantidad');
  const botonAgregar = $('boton-agregar');
  cantidad.max = String(producto.stock);
  if (producto.stock === 0) {
    cantidad.disabled = true;
    botonAgregar.disabled = true;
    botonAgregar.textContent = 'Sin stock';
  }

  $('form-compra').addEventListener('submit', (evento) => {
    evento.preventDefault();
    const unidades = Number(cantidad.value);
    const aviso = $('producto-agregado');

    if (!Number.isInteger(unidades) || unidades < 1 || unidades > producto.stock) {
      aviso.textContent = `Elegí una cantidad entre 1 y ${producto.stock}.`;
      return;
    }

    const agregado = addToCart(producto, unidades);
    aviso.textContent = agregado
      ? `✓ Agregaste ${unidades} × ${producto.name} al carrito.`
      : `Ya tenés en el carrito todo el stock disponible de ${producto.name}.`;
  });

  document.title = `${producto.name} — Cava & Tabla`;
  $('producto-cargando').hidden = true;
  $('producto').hidden = false;
}

async function iniciar() {
  actualizarContador();

  // Lee "?id=..." de la URL
  const id = new URLSearchParams(window.location.search).get('id');
  if (!id) {
    mostrarError(
      'Falta el producto',
      'No indicaste qué producto querés ver. Elegí uno del catálogo.',
    );
    return;
  }

  try {
    const { item } = await apiRequest(`/products/${encodeURIComponent(id)}`);
    mostrarProducto(item);
  } catch (error) {
    // 400 = id mal escrito, 404 = no existe: para el usuario es lo mismo
    if (error.status === 400 || error.status === 404) {
      mostrarError(
        'Producto no encontrado',
        'El producto que buscás no existe o el enlace está mal escrito.',
      );
    } else {
      mostrarError('No pudimos cargar el producto', error.message);
    }
  }
}

iniciar();
