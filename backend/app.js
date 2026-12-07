import express from 'express';
import { errorHandler, notFoundHandler } from './middlewares/error.middleware.js';
import authRoutes from './routes/auth.routes.js';
import productsRoutes from './routes/products.routes.js';

const app = express();

// Permite leer el body de las peticiones en formato JSON (req.body)
app.use(express.json());

// Ruta de salud: sirve para comprobar que el servidor está vivo
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'cava_y_tabla',
    token: 'LIBRE2026-MONTOYA-CT',
  });
});

// Rutas de autenticación: /api/auth/register, /login y /me
app.use('/api/auth', authRoutes);

// Rutas de productos (públicas por ahora; las de admin llegan en el Issue #14)
app.use('/api/products', productsRoutes);

// SIEMPRE al final: si ninguna ruta respondió, es 404; y cualquier error cae en errorHandler
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
