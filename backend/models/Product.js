import mongoose from 'mongoose';

export const CATEGORIAS = ['vinos-cava', 'quesos-artesanales', 'fiambres-tablas'];
export const RUBROS = ['vinoteca', 'queseria'];

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'El nombre es obligatorio'], trim: true },
    price: {
      type: Number,
      required: [true, 'El precio es obligatorio'],
      min: [0, 'El precio no puede ser negativo'],
    },
    category: {
      type: String,
      required: [true, 'La categoría es obligatoria'],
      enum: { values: CATEGORIAS, message: 'Categoría inválida: {VALUE}' },
    },
    rubro: {
      type: String,
      required: [true, 'El rubro es obligatorio'],
      enum: { values: RUBROS, message: 'Rubro inválido: {VALUE}' },
    },
    description: { type: String, required: [true, 'La descripción es obligatoria'], trim: true },
    // Si no se carga imagen, el frontend muestra el dibujo SVG de la tabla
    image: { type: String, trim: true, default: 'assets/img/tabla.svg' },
    origen: { type: String, required: [true, 'El origen es obligatorio'], trim: true },
    graduacionOMaduracion: {
      type: String,
      required: [true, 'La graduación o maduración es obligatoria'],
      trim: true,
    },
    maridajeSugerido: {
      type: String,
      required: [true, 'El maridaje sugerido es obligatorio'],
      trim: true,
    },
    stock: {
      type: Number,
      required: [true, 'El stock es obligatorio'],
      min: [0, 'El stock no puede ser negativo'],
    },
  },
  { timestamps: true },
);

export default mongoose.model('Product', productSchema);
