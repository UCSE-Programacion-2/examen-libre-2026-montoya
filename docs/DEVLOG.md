# Bitácora Técnica (DEVLOG) — Cava & Tabla

* **Estudiante:** Maite Montoya
* **Token de Autoría:** `LIBRE2026-MONTOYA-CT`
* **Proyecto:** Cava & Tabla (*Vinoteca & Quesería / Fiambres Artesanales*)

> **Instrucciones:** Actualizá cada sección al cerrar su etapa correspondiente. Esta bitácora respalda tu trazabilidad y tu defensa oral del **17/12/2026 18:30 (presencial)**.

---

## Etapa 0 — Setup e Identidad (Issues #1–#2)
* **PRs cerrados:** `#23`
* **Resumen técnico y decisiones iniciales:**
  * **Issue #1 (setup):** Creé la rama `chore/initial-setup`, activé los git hooks (validan Conventional Commits y bloquean el push a `main`) e instalé las dependencias de backend y frontend. `npm run lint` pasó sin errores; `format:check` marcaba los README de backend y frontend, que corregí con `npm run format`. Configuré el email `noreply` de GitHub para no exponer mi correo en un repo público, y completé mi usuario y el enfoque de diseño en el README.
  * **Issue #2 (catálogo e identidad):** Creé `docs/catalogo-base.md` con la propuesta híbrida, una paleta de colores (crema, borgoña, dorado tostado, verde oliva y marrón café) con contrastes WCAG 2.2 AA verificados, las tipografías (Playfair Display para títulos y Lato para textos), 12 productos con todos los atributos del dominio (`rubro`, `origen`, `graduacionOMaduracion`, `maridajeSugerido`, `stock`) repartidos en las 3 categorías, y un ejemplo de cálculo del Combo Maridaje Perfecto. Agregué un logo SVG propio en `frontend/assets/logo.svg`, inspirado en la estética de vinotecas gourmet pero sin copiar ningún logo existente.
  * **Decisión:** los fiambres y las tablas pertenecen al rubro `queseria`, porque la consigna define solo dos rubros; la categoría sirve para filtrar y el rubro para la regla del Combo. El dorado claro `#d4a64a` se usa solo como detalle decorativo, porque sobre crema no alcanza el contraste mínimo de 4.5:1.
* **Uso y validación de IA:**
  * **Issue #1:** Usé Claude como guía paso a paso: me explicó cada comando y por qué hacerlo, y me ayudó a redactar el enfoque de diseño a partir de la estética que yo elegí. Ejecuté yo misma todos los comandos y verifiqué los resultados con `npm run lint`, `npm run format:check`, `git status` y `git log`.
  * **Issue #2:** Tomando como referencia la estética que elegí, Claude me propuso la paleta (calculando los contrastes con la fórmula WCAG), los datos de los 12 productos y el código del logo SVG. Pedí ajustes al diseño del logo (por ejemplo, que el arco dorado quedara simétrico), revisé que las categorías y los rubros respeten la consigna y entendí cada dato y cada etiqueta del SVG antes de commitear.

---

## Etapa 1 — Frontend Estático (Issues #3–#8)
* **PRs cerrados:** `#...`
* **Decisiones de UI / Accesibilidad (ADR-001):** *(Paleta elegida, estrategia Mobile First, pruebas de contraste WCAG 2.2 AA)*
* **Bloqueos resueltos:** *(Completar)*
* **Uso y validación de IA:** *(Completar)*

---

## Etapa 2 — Backend Core & API REST (Issues #9–#15)
* **PRs cerrados:** `#...`
* **Decisiones de Modelado NoSQL y Seguridad (ADR-002):** *(Estructura del schema `Product`, validaciones, hashing `bcryptjs`, estrategia `JWT` y anonimización Ley 25.326)*
* **Bloqueos resueltos:** *(Completar)*
* **Uso y validación de IA:** *(Completar)*

---

## Etapa 3 — Integración JS Vanilla (Issues #16–#21)
* **PRs cerrados:** `#...`
* **Decisiones de Integración Cliente-Servidor (ADR-003):** *(Configuración CORS, diseño de `api.js`, manejo de sesión, implementación del **Combo Maridaje Perfecto (-10%)** y CRUD Admin)*
* **Bloqueos resueltos:** *(Completar)*
* **Uso y validación de IA:** *(Completar)*
