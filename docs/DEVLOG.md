# Bitácora Técnica (DEVLOG) — Cava & Tabla

* **Estudiante:** Maite Montoya
* **Token de Autoría:** `LIBRE2026-MONTOYA-CT`
* **Proyecto:** Cava & Tabla (*Vinoteca & Quesería / Fiambres Artesanales*)

> **Instrucciones:** Actualizá cada sección al cerrar su etapa correspondiente. Esta bitácora respalda tu trazabilidad y tu defensa oral del **17/12/2026 18:30 (presencial)**.

---

## Etapa 0 — Setup e Identidad (Issues #1–#2)
* **PRs cerrados:** `#...`
* **Resumen técnico y decisiones iniciales:** Creé la rama chore/initial-setup, activé los git hooks (validan Conventional Commits y bloquean el push a main) e instalé las dependencias de backend y frontend. npm run lint pasó sin errores; format:check marcaba los README de backend y frontend, que corregí con npm run format. Configuré el email noreply de GitHub para no exponer mi correo en un repo público, y completé mi usuario y el enfoque de diseño en el README.

* **Uso y validación de IA:** Usé Claude como guía paso a paso: me explicó cada comando y por qué hacerlo, y me ayudó a redactar el enfoque de diseño a partir de la estética que yo elegí. Ejecuté yo misma todos los comandos y verifiqué los resultados con npm run lint, npm run format:check, git status y git log.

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
