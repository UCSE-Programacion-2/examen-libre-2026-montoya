# Cava & Tabla — Vinoteca & Quesería / Fiambres Artesanales
**Examen Final Libre — Programación II (UCSE, 2026)**

* **Estudiante:** Maite Montoya — GitHub: [@maitemontoya](https://github.com/maitemontoya)
* **Token de Autoría:** `LIBRE2026-MONTOYA-CT`
* **Repositorio Oficial:** `https://github.com/UCSE-Programacion-2/examen-libre-2026-montoya`

---

## 🎨 Enfoque de Diseño

Quiero que Cava & Tabla se sienta como entrar a una cava gourmet de Jujuy: cálida, artesanal y elegante. Uso fondo crema, borgoña como color principal y detalles en dorado y verde oliva, con títulos en tipografía serif y textos en una sans-serif fácil de leer. El sitio está pensado primero para celular (Mobile First), con buen contraste (WCAG 2.2 AA), navegación por teclado y un badge en cada producto que indica si es de la vinoteca o de la quesería, para que el Combo Maridaje Perfecto sea fácil de descubrir.

---

## ⏰ Fechas Inamovibles

| Hito | Fecha y Hora Límite | Modalidad |
| :--- | :--- | :--- |
| **Cierre de Código (commit/merge final en `main`)** | **15/12/2026 23:59 (hora Argentina)** | Repositorio GitHub (último timestamp válido en `main`) |
| **Entrega de Video Demo (3 a 5 min)** | **16/12/2026 23:59 (hora Argentina)** | Comentario con enlace en el **Issue #22** *(sin modificar código)* |
| **Mesa de Examen Presencial** | **17/12/2026 18:30 (presencial)** | Live Coding **React** + **Teoría** + **Defensa del Proyecto** |

> ⚠️ **Leé primero la consigna completa:** toda la especificación de las Etapas 0 a 3, criterios de pre-aprobación y dinámica de la defensa está en **[docs/CONSIGNA.md](./docs/CONSIGNA.md)**.

---

## 🏪 Dominio Asignado: Cava & Tabla

Una boutique gastronómica en Jujuy que reúne vinos (incluyendo vinos de altura de la Quebrada de Humahuaca) con quesos estacionados, fiambres artesanales y tablas de maridaje.

### Categorías Mínimas (3 categorías, 12+ productos combinando ambos rubros)
* **Vinos de Cava & Altura** (`vinos-cava`): ej. Malbec de Altura Quebrada 750ml, Torrontés Jujeño Cosecha Tardía, Cabernet Franc Reserva.
* **Quesos Artesanales** (`quesos-artesanales`): ej. Queso de Cabra Estacionado 250g, Provoleta Ahumada Artesanal, Queso Brie de Granja 200g.
* **Fiambres & Tablas** (`fiambres-tablas`): ej. Jamón Crudo Reserva 200g, Salame Picado Grueso 250g, Tabla Degustación para 2 Personas.

### Regla de Negocio Distintiva (Combo Maridaje Perfecto)
Si el carrito contiene al menos **1 ítem del rubro `vinoteca`** y **1 ítem del rubro `queseria`**, aplicar automáticamente un **10% de descuento** ("Combo Maridaje Perfecto") mostrando Subtotal, Descuento (-10%) y Total Final.

---

## 📋 Mapa de Etapas y Trazabilidad (Trabajo por Tramos)

Este repositorio incluye **22 Issues pre-cargados** en la pestaña **Issues** agrupados en 5 Milestones. Debés trabajarlos **de forma incremental** (`1 Issue = 1 Rama = 1 Pull Request` con `Closes #ID`).

| Etapa | Foco Técnico | Carpeta Principal | Issues | Cierre Sugerido |
| :--- | :--- | :--- | :---: | :---: |
| **Etapa 0** | Setup, hooks y catálogo base | Raíz + `docs/` | `#1 – #2` | `04/12/2026` |
| **Etapa 1** | Frontend Estático (HTML5, CSS3, Responsive, WCAG 2.2 AA) | `frontend/` | `#3 – #8` | `07/12/2026` |
| **Etapa 2** | Backend Core (Node, Express 5, MongoDB/Mongoose, Bcrypt, JWT) | `backend/` | `#9 – #15` | `11/12/2026` |
| **Etapa 3** | Integración JS Vanilla (`fetch`, DOM, `CORS`, Carrito + Combo, Admin) | `frontend/src/` + `backend/` | `#16 – #21` | **`15/12/2026 23:59`** |
| **Video Demo** | Video de respaldo (3–5 min) sin tocar código | **Issue #22** | `#22` | **`16/12/2026 23:59`** |

> 🚫 **Prohibido usar React u otros frameworks JS en este repositorio.** La etapa de **React (U7–U8)** se evalúa presencialmente el **17/12/2026 18:30 (presencial)**.

---

## 🚀 Cómo Ejecutar el Proyecto Localmente

*(Completar/ajustar si agregás pasos adicionales durante el desarrollo)*

### 1. Activar Git Hooks (Conventional Commits)
```bash
node scripts/install-git-hooks.mjs
```

### 2. Levantar el Backend
```bash
cd backend
npm install
cp .env.example .env   # Configurar MONGO_URI y JWT_SECRET (nunca commitear .env)
npm run seed           # Carga usuarios ficticios y 12+ productos de Cava & Tabla
npm run dev
```

### 3. Levantar el Frontend (Vanilla)
```bash
cd frontend
npm install
npm run lint
# Servir frontend/ con VS Code Live Server o npx serve .
```

### Credenciales Ficticias de Prueba (Seed — Ley 25.326)
Usuarios ficticios generados por `npm run seed`:
* **Admin:** `admin@cava-y-tabla.test` / `AdminPassword123!`
* **Cliente:** `usuario@cava-y-tabla.test` / `Password123!`

### Cómo probar
* **Frontend:** abrir `frontend/index.html` con Live Server (con el backend corriendo en el puerto 4000).
* **API:** abrir `docs/api-tests.http` con la extensión REST Client de VS Code.

---

## 📚 Documentación Incluida en el Repositorio
* **[docs/CONSIGNA.md](./docs/CONSIGNA.md):** Enunciado completo, requisitos técnicos, reglas anti-plagio y rúbrica.
* **[docs/api-contract.md](./docs/api-contract.md):** Contrato REST recomendado para Cava & Tabla.
* **[docs/DEVLOG.md](./docs/DEVLOG.md):** Bitácora técnica obligatoria (decisiones, bloqueos y declaración de uso de IA).
* **[docs/convencional-commits.md](./docs/convencional-commits.md):** Formato de commits exigido por el hook y GitHub Actions.
* **[docs/api-tests.http](./docs/api-tests.http):** Colección de pruebas HTTP para REST Client.
