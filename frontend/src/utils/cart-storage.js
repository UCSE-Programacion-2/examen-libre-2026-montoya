// Clave con la que se guarda el carrito en el navegador
const CART_KEY = 'cyt_carrito';

// Lee el carrito. Si no hay nada o el dato está roto, devuelve un carrito vacío
export function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) ?? [];
  } catch {
    return [];
  }
}

// Guarda el carrito y actualiza el numerito del header
export function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  actualizarContador();
}

// Agrega un producto. Si ya estaba, suma la cantidad sin pasarse del stock
export function addToCart(producto, cantidad = 1) {
  const cart = getCart();
  const existente = cart.find((item) => item.id === producto._id);

  if (existente) {
    existente.cantidad = Math.min(existente.cantidad + cantidad, producto.stock);
  } else {
    cart.push({
      id: producto._id,
      name: producto.name,
      price: producto.price,
      image: producto.image,
      category: producto.category,
      rubro: producto.rubro, // clave para el Combo Maridaje Perfecto (Issue #20)
      stock: producto.stock,
      cantidad: Math.min(cantidad, producto.stock),
    });
  }

  saveCart(cart);
}

// Total de unidades (2 Malbec + 1 queso = 3)
export function contarUnidades() {
  return getCart().reduce((total, item) => total + item.cantidad, 0);
}

// Actualiza todos los contadores ".cart-count" de la página
export function actualizarContador() {
  document.querySelectorAll('.cart-count').forEach((elemento) => {
    elemento.textContent = String(contarUnidades());
  });
}
