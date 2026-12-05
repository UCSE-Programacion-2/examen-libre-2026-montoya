# Catálogo Base e Identidad Visual — Cava & Tabla

## Propuesta Híbrida

Cava & Tabla es una boutique gastronómica de Jujuy que une en un solo lugar una **vinoteca** con vinos de altura de la Quebrada de Humahuaca y una **quesería y fiambrería artesanal** con quesos estacionados, fiambres curados y tablas para compartir. La idea es que el cliente arme su propia experiencia de maridaje: elegir un vino y acompañarlo con lo que mejor le combina. Para incentivarlo existe el **Combo Maridaje Perfecto**: si el carrito tiene al menos un producto de la vinoteca y uno de la quesería, se aplica automáticamente un 10% de descuento.

## Paleta de Colores

Inspirada en los colores del vino tinto, el queso estacionado, la madera de las tablas y las hojas de olivo.

| Rol | Color | HEX | Uso |
| :--- | :--- | :--- | :--- |
| Fondo principal | Crema (queso estacionado) | `#f5f0e6` | Fondo general del sitio |
| Fondo de tarjetas | Marfil | `#fffdf8` | Tarjetas de productos y formularios |
| Color principal | Borgoña (vino tinto) | `#7f1d1d` | Títulos, botones principales, badge **vinoteca** |
| Hover / activo | Borgoña oscuro | `#5c1414` | Botones al pasar el mouse o hacer foco |
| Acento | Dorado tostado | `#92400e` | Precios y enlaces |
| Acento secundario | Verde oliva | `#4d5b23` | Badge **quesería**, mensajes de éxito y banner del Combo |
| Texto | Marrón café | `#2b1d14` | Texto general y fondo del footer |
| Detalle decorativo | Dorado claro | `#d4a64a` | Bordes, líneas y logo; texto **solo** sobre fondo oscuro |

### Contrastes verificados (WCAG 2.2 AA: mínimo 4.5:1 para texto)

| Texto | Fondo | Contraste | Resultado |
| :--- | :--- | :---: | :---: |
| Marrón café `#2b1d14` | Crema `#f5f0e6` | 14.35:1 | ✅ AA |
| Marrón café `#2b1d14` | Marfil `#fffdf8` | 16.03:1 | ✅ AA |
| Borgoña `#7f1d1d` | Crema `#f5f0e6` | 8.82:1 | ✅ AA |
| Crema `#f5f0e6` (texto de botón) | Borgoña `#7f1d1d` | 8.82:1 | ✅ AA |
| Crema `#f5f0e6` | Borgoña oscuro `#5c1414` | 11.81:1 | ✅ AA |
| Dorado tostado `#92400e` | Crema `#f5f0e6` | 6.24:1 | ✅ AA |
| Crema `#f5f0e6` (texto de badge) | Verde oliva `#4d5b23` | 6.52:1 | ✅ AA |
| Dorado claro `#d4a64a` | Marrón café `#2b1d14` (footer) | 7.26:1 | ✅ AA |
| Dorado claro `#d4a64a` | Crema `#f5f0e6` | 1.98:1 | ❌ Solo decorativo, nunca para texto |

## Tipografías

- **Títulos:** *Playfair Display* (serif). Elegante y clásica, transmite el estilo de una cava gourmet.
- **Textos:** *Lato* (sans-serif). Limpia y muy legible en pantallas chicas.
- Ambas son gratuitas (Google Fonts). Se usan solo dos familias para que el sitio cargue rápido.

## Logo

Isotipo propio: las iniciales **"C&T"** en tipografía serif dentro de un círculo con borde dorado claro, sobre fondo crema. Archivo liviano en `frontend/assets/logo.svg`.

