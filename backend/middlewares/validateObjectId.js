import mongoose from 'mongoose';

// Un ObjectId de MongoDB tiene 24 caracteres hexadecimales.
// Si el :id no tiene ese formato, cortamos antes de consultar la base.
export function validateObjectId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({
      error: { code: 'BAD_REQUEST', message: 'El ID no tiene un formato válido' },
    });
  }
  return next();
}
