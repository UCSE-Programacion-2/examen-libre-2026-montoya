// Formato de pesos argentinos: 18500 → "$ 18.500"
const formatoPesos = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 0,
});

export function formatPrice(valor) {
  return formatoPesos.format(valor);
}

// Dibujos SVG propios que se muestran si la foto de un producto no carga
const IMAGENES_RESPALDO = {
  'vinos-cava': 'assets/img/vino.svg',
  'quesos-artesanales': 'assets/img/queso.svg',
  'fiambres-tablas': 'assets/img/fiambre.svg',
};

export function imagenDeRespaldo(category) {
  return IMAGENES_RESPALDO[category] ?? 'assets/img/tabla.svg';
}
