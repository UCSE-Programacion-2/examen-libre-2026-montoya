import { Router } from 'express';
import {
  createProduct,
  deleteProduct,
  getProductById,
  getProducts,
  updateProduct,
} from '../controllers/products.controller.js';
import { requireAdmin, verifyToken } from '../middlewares/auth.middleware.js';
import { validateObjectId } from '../middlewares/validateObjectId.js';

const router = Router();

// Públicas
router.get('/', getProducts);
router.get('/:id', validateObjectId, getProductById);

// Solo admin: primero "¿quién sos?" (401), después "¿tenés permiso?" (403), después "¿el ID es válido?" (400)
router.post('/', verifyToken, requireAdmin, createProduct);
router.put('/:id', verifyToken, requireAdmin, validateObjectId, updateProduct);
router.patch('/:id', verifyToken, requireAdmin, validateObjectId, updateProduct);
router.delete('/:id', verifyToken, requireAdmin, validateObjectId, deleteProduct);

export default router;
