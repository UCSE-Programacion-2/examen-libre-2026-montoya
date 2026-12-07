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
