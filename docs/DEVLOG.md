# Bitácora Técnica (DEVLOG) — Cava & Tabla

* **Estudiante:** Maite Montoya
* **Token de Autoría:** `LIBRE2026-MONTOYA-CT`
* **Proyecto:** Cava & Tabla (*Vinoteca & Quesería / Fiambres Artesanales*)

> **Instrucciones:** Actualizá cada sección al cerrar su etapa correspondiente. Esta bitácora respalda tu trazabilidad y tu defensa oral del **17/12/2026 18:30 (presencial)**.

---

## Etapa 0 — Setup e Identidad (Issues #1–#2)
* **PRs cerrados:** `#23`, `#24`
* **Resumen técnico y decisiones iniciales:**
  * **Issue #1 (setup):** Creé la rama `chore/initial-setup`, activé los git hooks (validan Conventional Commits y bloquean el push a `main`) e instalé las dependencias de backend y frontend. `npm run lint` pasó sin errores; `format:check` marcaba los README de backend y frontend, que corregí con `npm run format`. Configuré el email `noreply` de GitHub para no exponer mi correo en un repo público, y completé mi usuario y el enfoque de diseño en el README.
  * **Issue #2 (catálogo e identidad):** Creé `docs/catalogo-base.md` con la propuesta híbrida, una paleta de colores (crema, borgoña, dorado tostado, verde oliva y marrón café) con contrastes WCAG 2.2 AA verificados, las tipografías (Playfair Display para títulos y Lato para textos), 12 productos con todos los atributos del dominio (`rubro`, `origen`, `graduacionOMaduracion`, `maridajeSugerido`, `stock`) repartidos en las 3 categorías, y un ejemplo de cálculo del Combo Maridaje Perfecto. Agregué un logo SVG propio en `frontend/assets/logo.svg`, inspirado en la estética de vinotecas gourmet pero sin copiar ningún logo existente.
  * **Decisión:** los fiambres y las tablas pertenecen al rubro `queseria`, porque la consigna define solo dos rubros; la categoría sirve para filtrar y el rubro para la regla del Combo. El dorado claro `#d4a64a` se usa solo como detalle decorativo, porque sobre crema no alcanza el contraste mínimo de 4.5:1.
* **Uso y validación de IA:**
  * **Issue #1:** Usé Claude como guía paso a paso: me explicó cada comando y por qué hacerlo, y me ayudó a redactar el enfoque de diseño a partir de la estética que yo elegí. Ejecuté yo misma todos los comandos y verifiqué los resultados con `npm run lint`, `npm run format:check`, `git status` y `git log`.
  * **Issue #2:** Tomando como referencia la estética que elegí, Claude me propuso la paleta (calculando los contrastes con la fórmula WCAG), los datos de los 12 productos y el código del logo SVG. Pedí ajustes al diseño del logo (por ejemplo, que el arco dorado quedara simétrico), revisé que las categorías y los rubros respeten la consigna y entendí cada dato y cada etiqueta del SVG antes de commitear.

---

## Etapa 1 — Frontend Estático (Issues #3–#8)
* **PRs cerrados:** `#25`, `#26`, `#27`, `#28`, `#29`, `#30`
* **Decisiones de UI / Accesibilidad (ADR-001):**
  * **Identidad visual:** paleta borgoña, crema, dorado y oliva, definida con variables CSS en `variables.css` para cambiar un color en un solo lugar. Para que el sitio no se vea "plano", sumé degradados, un título gigante en la portada, stickers inclinados, una cinta animada y fotos de producto. Las fotos son realistas, generadas con IA, y pesan menos de 70 KB cada una en formato WebP.
  * **Mobile First:** los estilos base son para celular y se agregan cambios con `@media (min-width: 768px)` y `(min-width: 1024px)`. Uso **CSS Grid** para las grillas (catálogo, detalle, carrito, admin) y **Flexbox** para alinear dentro de cada bloque.
  * **Contraste WCAG 2.2 AA:** calculé el contraste de cada combinación de texto y fondo. El dorado claro no llegaba a 4.5:1 sobre borgoña, así que creé un **dorado brillo** (6.00:1). Sobre el fondo oliva, el texto va en crema. Los contrastes están en `docs/catalogo-base.md`.
  * **Accesibilidad:** HTML semántico (`header`, `nav`, `main`, `section`, `article`, `footer`), link "Saltar al contenido", `aria-current="page"` en el menú, `:focus-visible` en todo lo que se puede enfocar, áreas táctiles de 44px, `<label for>` en todos los campos, `alt` descriptivo en las fotos y `alt=""` o `aria-hidden` en lo decorativo, `prefers-reduced-motion` para las animaciones y títulos en orden (`h1` → `h2` → `h3`).
  * **Preparado para la Etapa 3:** cada dato que va a venir de la API tiene un `id` (`producto-nombre`, `resumen-total`, `inventario-tbody`...). Los estados que dependen de la lógica (combo pendiente y producto no encontrado) ya están maquetados y ocultos con `hidden`.
* **Bloqueos resueltos:**
  * Dos veces hice un commit con el archivo vacío porque no lo había guardado (`0 insertions`). Lo corregí con un commit nuevo y desde entonces verifico con `wc -l` antes del `add`.
  * La sección `## Uso de IA` y el `Closes #4` se perdieron al pegar la descripción del PR #26 y falló el check **PR Guardrails**. Lo corregí editando la descripción.
  * En `carrito.html` se veían los dos avisos del combo a la vez: `display: flex` le ganaba al atributo `hidden`. Lo solucioné con `.combo-aviso[hidden] { display: none; }`.
  * En celular, la tabla del admin desbordaba toda la página porque un hijo de un grid no se achica por debajo de su contenido. Lo solucioné con `min-width: 0` y un contenedor con `overflow-x: auto`.
  * Stylelint marcó `no-descending-specificity` en `forms.css`. Lo resolví usando el selector `.opcion input[type='radio']`.
  * Las primeras fotos que agregué eran PNG con la extensión cambiada a `.webp` (2 MB cada una). Deshice el commit con `git reset --soft HEAD~1` y las reemplacé por WebP reales de 800px.
* **Uso y validación de IA:** usé Claude como guía en cada Issue de la etapa: me explicó cada paso y me propuso el código de las vistas y los estilos, que revisé y entendí antes de commitear. Generé las fotos de producto con IA (ChatGPT) a partir de indicaciones de estilo, sin texto ni marcas, y elegí cuáles usar. Validé todo con `npm run lint` y `npm run format:check`, probé las 5 vistas en Live Server en celular y escritorio, navegué con el teclado y revisé que los checks de GitHub (Conventional Commits y PR Guardrails) pasaran en cada PR.

---

* **PRs cerrados:** `#31` (servidor Express y `/api/health`), `#32` (conexión a MongoDB), `#33` (User, registro y login), `#34` (middlewares), `#35` (Product y lectura con filtros), `#36` (CRUD admin) y el PR del Issue #15 (seed y pruebas HTTP).

* **Decisiones de Modelado NoSQL y Seguridad (ADR-002):**
  * **Arquitectura MVC:** `app.js` configura Express y las rutas; `server.js` valida el entorno, conecta a la base y recién ahí escucha (top-level await). Separé `models/`, `controllers/`, `routes/` y `middlewares/` para que cada archivo tenga una sola responsabilidad.
  * **Base de datos:** MongoDB Atlas (cluster gratuito M0) con un usuario de base exclusivo para este proyecto. La URI y el `JWT_SECRET` viven solo en `.env`; en el repo está `.env.example` con valores ficticios. Uso el puerto 4000 que define `docs/api-contract.md`.
  * **Schema `Product`:** una sola colección para el catálogo híbrido. `rubro` (`vinoteca`/`queseria`) separa los dos negocios y es la base del Combo Maridaje Perfecto; `category` usa un `enum` con las 3 categorías. `price` y `stock` tienen `min: 0`, y los campos del dominio (`origen`, `graduacionOMaduracion`, `maridajeSugerido`) son obligatorios. `image` tiene por defecto el SVG de la tabla como fallback.
  * **Filtros:** el objeto de búsqueda se arma dinámicamente, agregando cada filtro solo si viene en la URL, así funcionan solos o combinados. `q` usa una regex case-insensitive **escapada** sobre `name`, `origen` y `maridajeSugerido`.
  * **Contraseñas:** hash con `bcryptjs` (salt 10); el campo `password` tiene `select: false` para que nunca se devuelva por error.
  * **JWT:** el token lleva `{ id, role }`, se firma con `JWT_SECRET` y vence a las 8 h. El servidor no guarda sesiones: `verifyToken` valida la firma en cada petición.
  * **Roles:** el registro ignora el campo `role` del body, así que nadie puede autoasignarse admin. Las rutas de escritura usan la cadena `verifyToken → requireAdmin → validateObjectId` (401 → 403 → 400).
  * **Errores:** un `errorHandler` central responde siempre `{ error: { code, message } }`: JSON mal formado y validaciones de Mongoose dan 400, duplicados 409, y lo inesperado 500 sin stack trace. El login falla con un mensaje genérico para no revelar qué emails existen.
  * **Ley 25.326:** los usuarios del seed son ficticios (dominio `.test`) y ningún dato real ni credencial está en el repositorio.
  * **Seed idempotente:** borra y vuelve a cargar los 12 productos, y hace *upsert* por email de los 2 usuarios: correrlo varias veces deja la base igual.

* **Bloqueos resueltos:**
  * `.env.example` no se podía subir porque `**/.env.*` lo ignoraba: agregué la excepción `!**/.env.example` en `.gitignore`.
  * Las carpetas MVC ya venían con `.gitkeep` desde la plantilla, por eso el primer commit decía "nothing to commit".
  * En Atlas, el asistente proponía clusters pagos (M30/M10) y el gratuito estaba pausado por inactividad: usé el cluster FREE existente y lo reactivé con *Resume*.
  * `querySrv ECONNREFUSED` al conectar: Node no resolvía el registro SRV de `mongodb+srv` en mi red. Lo diagnostiqué comparando con el DNS de Google y lo resolví con `dns.setServers` en `config/db.js`.
  * Token de admin con rol `user`: lo había pedido antes de cambiar el rol en la base. Aprendí que el rol queda dentro del JWT y que hay que volver a loguearse.
  * Pegué la función `me` en el middleware además del controlador; lo detecté antes del commit y lo restauré con `git restore`.

* **Uso y validación de IA:** usé Claude como guía paso a paso: me explicaba cada concepto (middleware, bcrypt, JWT, 401 vs 403, idempotencia) y me daba el código que yo copiaba, ejecutaba y probaba. Validé cada endpoint con curl y después con REST Client (`docs/api-tests.http`), revisé los datos en MongoDB Compass y corrí `npm run lint` antes de cada commit. Los textos de las descripciones de los productos los revisé y adapté al tono del sitio.

---

## Etapa 3 — Integración JS Vanilla (Issues #16–#21)
* **PRs cerrados:** `#...`
* **Decisiones de Integración Cliente-Servidor (ADR-003):** *(Configuración CORS, diseño de `api.js`, manejo de sesión, implementación del **Combo Maridaje Perfecto (-10%)** y CRUD Admin)*
* **Bloqueos resueltos:** *(Completar)*
* **Uso y validación de IA:** *(Completar)*
