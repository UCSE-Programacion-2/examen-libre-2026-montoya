import { Router } from 'express';
import { getProductById, getProducts } from '../controllers/products.controller.js';
import { validateObjectId } from '../middlewares/validateObjectId.js';

const router = Router();

router.get('/', getProducts);
router.get('/:id', validateObjectId, getProductById);

export default router;
