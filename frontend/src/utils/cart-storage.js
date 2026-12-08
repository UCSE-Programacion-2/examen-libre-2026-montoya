// Clave con la que se guarda el carrito en el navegador
const CART_KEY = 'cyt_carrito';
export const DESCUENTO_COMBO = 0.1; // 10%

export function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) ?? [];
  } catch {
    return [];
  }
}

// Guarda y actualiza el numerito del header en tiempo real
export function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  actualizarContador();
}

// Agrega un producto. Devuelve false si ya estaba todo el stock en el carrito
export function addToCart(producto, cantidad = 1) {
  const cart = getCart();
  const existente = cart.find((item) => item.id === producto._id);
  const enCarrito = existente?.cantidad ?? 0;

  if (enCarrito >= producto.stock) return false;

  if (existente) {
    existente.cantidad = Math.min(enCarrito + cantidad, producto.stock);
  } else {
    cart.push({
      id: producto._id,
      name: producto.name,
      price: producto.price,
      image: producto.image,
      category: producto.category,
      rubro: producto.rubro, // clave para el Combo Maridaje Perfecto
      stock: producto.stock,
      cantidad: Math.min(cantidad, producto.stock),
    });
  }

  saveCart(cart);
  return true;
}

// Suma o resta unidades: nunca menos de 1 ni más que el stock
export function cambiarCantidad(id, diferencia) {
  const cart = getCart();
  const item = cart.find((producto) => producto.id === id);
  if (!item) return;
  item.cantidad = Math.min(Math.max(item.cantidad + diferencia, 1), item.stock);
  saveCart(cart);
}

export function eliminarDelCarrito(id) {
  saveCart(getCart().filter((item) => item.id !== id));
}

export function vaciarCarrito() {
  saveCart([]);
}

// REGLA DE NEGOCIO: Combo Maridaje Perfecto
// Si hay al menos 1 ítem de "vinoteca" y 1 de "queseria" → 10% de descuento
export function calcularTotales(cart) {
  const subtotal = cart.reduce((total, item) => total + item.price * item.cantidad, 0);
  const tieneVino = cart.some((item) => item.rubro === 'vinoteca');
  const tieneQueseria = cart.some((item) => item.rubro === 'queseria');
  const comboActivo = tieneVino && tieneQueseria;
  const descuento = comboActivo ? Math.round(subtotal * DESCUENTO_COMBO) : 0;

  return {
    subtotal,
    descuento,
    total: subtotal - descuento,
    comboActivo,
    tieneVino,
    tieneQueseria,
  };
}

export function contarUnidades() {
  return getCart().reduce((total, item) => total + item.cantidad, 0);
}

export function actualizarContador() {
  document.querySelectorAll('.cart-count').forEach((elemento) => {
    elemento.textContent = String(contarUnidades());
  });
}
