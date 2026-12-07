import Product from '../models/Product.js';

// Escapa caracteres especiales (. * + ? etc.) para que "q" se busque como texto literal
function escapeRegex(texto) {
  return texto.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// GET /api/products?category=&rubro=&q=
export async function getProducts(req, res) {
  const { category, rubro, q } = req.query;
  const filtro = {};

  // Cada filtro se agrega solo si viene: así funcionan solos o combinados
  if (typeof category === 'string' && category) filtro.category = category;
  if (typeof rubro === 'string' && rubro) filtro.rubro = rubro;

  if (typeof q === 'string' && q.trim()) {
    // 'i' = case-insensitive: "QUEBRADA", "quebrada" y "Quebrada" coinciden
    const regex = new RegExp(escapeRegex(q.trim()), 'i');
    filtro.$or = [{ name: regex }, { origen: regex }, { maridajeSugerido: regex }];
  }

  const items = await Product.find(filtro).sort({ createdAt: -1 });
  return res.status(200).json({ items });
}

// GET /api/products/:id (validateObjectId ya revisó el formato del id)
export async function getProductById(req, res) {
  const item = await Product.findById(req.params.id);
  if (!item) {
    return res.status(404).json({
      error: { code: 'NOT_FOUND', message: 'Producto no encontrado' },
    });
  }
  return res.status(200).json({ item });
}

// Solo estos campos se aceptan del body: si mandan _id, createdAt u otros, se ignoran
const CAMPOS_PERMITIDOS = [
  'name',
  'price',
  'category',
  'rubro',
  'description',
  'image',
  'origen',
  'graduacionOMaduracion',
  'maridajeSugerido',
  'stock',
];

function tomarCamposPermitidos(body) {
  const datos = {};
  for (const campo of CAMPOS_PERMITIDOS) {
    if (body?.[campo] !== undefined) datos[campo] = body[campo];
  }
  return datos;
}

function productoNoEncontrado(res) {
  return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Producto no encontrado' } });
}

// POST /api/products (admin)
export async function createProduct(req, res) {
  // Si falla una validación del Schema, Mongoose lanza ValidationError y el errorHandler responde 400
  const item = await Product.create(tomarCamposPermitidos(req.body));
  return res.status(201).json({ item });
}

// PUT/PATCH /api/products/:id (admin)
export async function updateProduct(req, res) {
  const item = await Product.findByIdAndUpdate(req.params.id, tomarCamposPermitidos(req.body), {
    new: true, // devuelve el producto YA actualizado
    runValidators: true, // aplica las validaciones del Schema también al editar (ej: price >= 0)
  });
  if (!item) return productoNoEncontrado(res);
  return res.status(200).json({ item });
}

// DELETE /api/products/:id (admin)
export async function deleteProduct(req, res) {
  const item = await Product.findByIdAndDelete(req.params.id);
  if (!item) return productoNoEncontrado(res);
  return res.status(200).json({ message: 'Producto eliminado', item });
}
