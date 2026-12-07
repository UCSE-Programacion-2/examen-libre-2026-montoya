# Backend API REST — Cava & Tabla

Esta carpeta concentra el desarrollo de **Etapa 2 (Issues #9–#15)** y el ajuste de **CORS (Issue #16)** en arquitectura MVC.

## Estructura sugerida

- `config/db.js` — conexión Mongoose
- `models/` — `User.js`, `Product.js`
- `controllers/` — `auth.controller.js`, `products.controller.js`
- `routes/` — `auth.routes.js`, `products.routes.js`
- `middlewares/` — `auth.middleware.js`, `error.middleware.js`
- `scripts/seed.js` — carga inicial reproducible de usuarios ficticios y 12+ productos
- `server.js` — entrada principal de Express

## Comandos

```bash
npm install
cp .env.example .env
npm run seed
npm run dev
npm run lint
```

## Variables de entorno

Copiar `.env.example` a `.env` y completar: `PORT` (4000), `MONGO_URI` (Atlas o local), `JWT_SECRET` (clave larga aleatoria) y `FRONTEND_ORIGIN`. El `.env` real nunca se sube al repositorio.

## Usuarios de prueba (100% ficticios — Ley 25.326)

Los crea `npm run seed` (con la contraseña hasheada con bcryptjs). Usan el dominio `.test`, que no existe en internet.

| Rol   | Email                       | Contraseña          |
| :---- | :-------------------------- | :------------------ |
| admin | `admin@cava-y-tabla.test`   | `AdminPassword123!` |
| user  | `usuario@cava-y-tabla.test` | `Password123!`      |

## Seed idempotente

`npm run seed` se puede correr las veces que haga falta: borra y vuelve a cargar los 12 productos del catálogo, y crea o actualiza (upsert por email) los 2 usuarios de prueba sin duplicarlos.

## Pruebas de la API

Todas las pruebas están en `docs/api-tests.http` (extensión **REST Client** de VS Code): hacer login con la prueba 3 y la 4b, copiar los tokens en `@adminToken` y `@userToken`, y usar "Send Request" en cada caso.
