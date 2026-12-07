import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'El nombre es obligatorio'],
      trim: true,
      minlength: 2,
    },
    email: {
      type: String,
      required: [true, 'El email es obligatorio'],
      unique: true, // índice único en MongoDB: no puede haber dos cuentas con el mismo email
      lowercase: true, // "Ana@Mail.com" se guarda como "ana@mail.com"
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'El email no es válido'],
    },
    password: {
      type: String,
      required: true,
      select: false, // por defecto NO se trae en las consultas (no se filtra por error)
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },
  },
  { timestamps: true }, // agrega createdAt y updatedAt automáticamente
);

export default mongoose.model('User', userSchema);
