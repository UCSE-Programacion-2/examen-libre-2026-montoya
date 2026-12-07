import express from 'express';
import authRoutes from './routes/auth.routes.js';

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

// Rutas de autenticación: /api/auth/register y /api/auth/login
app.use('/api/auth', authRoutes);
export default app;
