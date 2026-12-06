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

### Colores agregados en la Etapa 1

Al diseñar las vistas sumé algunos tonos para dar más profundidad, sin cambiar la paleta base:

| Rol | HEX | Uso |
| :--- | :--- | :--- |
| Pergamino | `#ede3cf` | Fondos alternos y detrás de las fotos |
| Vino profundo | `#3b0d0d` | Final del degradado vino y texto sobre dorado |
| Dorado brillo | `#e9c46a` | Palabras destacadas sobre fondo vino |
| Oliva oscuro | `#3a4419` | Final del degradado oliva |
| Borde | `#e4dccb` | Bordes de tarjetas, campos y tablas |
| Error | `#9b1c1c` | Botón Eliminar y aviso de stock bajo |

| Texto | Fondo | Contraste | Resultado |
| :--- | :--- | :---: | :---: |
| Dorado brillo `#e9c46a` | Borgoña `#7f1d1d` | 6.00:1 | ✅ AA |
| Vino profundo `#3b0d0d` | Dorado brillo `#e9c46a` | 10.06:1 | ✅ AA |
| Crema `#f5f0e6` | Oliva oscuro `#3a4419` | 9.15:1 | ✅ AA |
| Error `#9b1c1c` | Marfil `#fffdf8` | 8.02:1 | ✅ AA |
| Borgoña `#7f1d1d` | Pergamino `#ede3cf` | 7.87:1 | ✅ AA |
| Dorado claro `#d4a64a` | Borgoña `#7f1d1d` | 4.46:1 | ❌ Por eso creé el dorado brillo |
| Dorado brillo `#e9c46a` | Verde oliva `#4d5b23` | 4.43:1 | ❌ Por eso el texto sobre oliva va en crema |

## Tipografías

- **Títulos:** *Playfair Display* (serif). Elegante y clásica, transmite el estilo de una cava gourmet.
- **Textos:** *Lato* (sans-serif). Limpia y muy legible en pantallas chicas.
- Ambas son gratuitas (Google Fonts). Se usan solo dos familias para que el sitio cargue rápido.

## Logo

Isotipo propio: las iniciales **"C&T"** en tipografía serif dentro de un círculo con borde dorado claro, sobre fondo crema. Archivo liviano en `frontend/assets/logo.svg`.

## Catálogo (12 productos)

### Resumen por categoría y rubro

| Categoría | Slug | Rubro | Cantidad |
| :--- | :--- | :--- | :---: |
| Vinos de Cava & Altura | `vinos-cava` | `vinoteca` | 4 |
| Quesos Artesanales | `quesos-artesanales` | `queseria` | 4 |
| Fiambres & Tablas | `fiambres-tablas` | `queseria` | 4 |

### Productos

| # | Nombre | Categoría | Rubro | Origen | Graduación / Maduración | Maridaje sugerido | Precio (ARS) | Stock |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- | ---: | ---: |
| 1 | Malbec de Altura Quebrada 750ml | vinos-cava | vinoteca | Quebrada de Humahuaca, Jujuy | 14.2% vol. | Quesos duros y jamón crudo | 18500 | 24 |
| 2 | Torrontés Jujeño Cosecha Tardía | vinos-cava | vinoteca | Quebrada de Humahuaca, Jujuy | 11.5% vol. | Queso azul y postres con frutos secos | 14200 | 18 |
| 3 | Cabernet Franc Reserva | vinos-cava | vinoteca | Valle de Cafayate, Salta | 14.5% vol. | Pategrás reserva y salame picado grueso | 21900 | 15 |
| 4 | Espumante Extra Brut | vinos-cava | vinoteca | Valle de Uco, Mendoza | 12.5% vol. | Queso brie y tablas para compartir | 16800 | 20 |
| 5 | Queso de Cabra Estacionado 250g | quesos-artesanales | queseria | Quebrada de Humahuaca, Jujuy | 4 meses estacionado | Torrontés y vinos blancos frescos | 9600 | 30 |
| 6 | Provoleta Ahumada Artesanal | quesos-artesanales | queseria | Suipacha, Buenos Aires | Ahumado natural, 60 días | Malbec joven, ideal a la parrilla | 7400 | 25 |
| 7 | Queso Brie de Granja 200g | quesos-artesanales | queseria | Tandil, Buenos Aires | Madurado 45 días | Espumante extra brut | 8900 | 16 |
| 8 | Pategrás Reserva 300g | quesos-artesanales | queseria | Villa María, Córdoba | 6 meses estacionado | Cabernet franc y Malbec de altura | 10500 | 22 |
| 9 | Jamón Crudo Reserva 200g | fiambres-tablas | queseria | Colonia Caroya, Córdoba | Curado 12 meses | Malbec de altura y espumante | 11800 | 20 |
| 10 | Salame Picado Grueso 250g | fiambres-tablas | queseria | Tandil, Buenos Aires | Curado 90 días | Cabernet franc y vinos tintos intensos | 8200 | 28 |
| 11 | Tabla Degustación para 2 Personas | fiambres-tablas | queseria | Elaboración propia, San Salvador de Jujuy | Selección de quesos y fiambres curados (60 a 180 días) | Malbec de altura o espumante | 24500 | 10 |
| 12 | Tabla Criolla de Altura para 4 | fiambres-tablas | queseria | Elaboración propia con productos de la Quebrada, Jujuy | Quesos de cabra estacionados y fiambres curados (90 días) | Malbec y Cabernet franc de altura | 42000 | 8 |

### Ejemplo de Combo Maridaje Perfecto

Si el carrito tiene **Malbec de Altura Quebrada** ($18.500, vinoteca) + **Pategrás Reserva** ($10.500, queseria):

- Subtotal: $29.000
- Descuento Combo Maridaje Perfecto (-10%): -$2.900
- **Total final: $26.100**

Si el carrito tiene solo productos de un rubro (por ejemplo, dos vinos), el descuento es $0.