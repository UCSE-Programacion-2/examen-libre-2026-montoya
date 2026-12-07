// Se ejecuta cuando ninguna ruta coincidió con la petición
export function notFoundHandler(req, res) {
  res.status(404).json({
    error: { code: 'NOT_FOUND', message: `No existe la ruta ${req.method} ${req.originalUrl}` },
  });
}

// Express lo reconoce como manejador de errores porque tiene 4 parámetros
export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);

  // Body con JSON mal escrito (ej: falta una comilla)
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      error: { code: 'BAD_REQUEST', message: 'El cuerpo de la petición no es un JSON válido' },
    });
  }

  // Validaciones del Schema de Mongoose (required, enum, min, etc.)
  if (err.name === 'ValidationError' || err.name === 'CastError') {
    return res.status(400).json({ error: { code: 'BAD_REQUEST', message: err.message } });
  }

  // Índice único repetido (ej: email duplicado)
  if (err.code === 11000) {
    return res.status(409).json({
      error: { code: 'CONFLICT', message: 'Ya existe un registro con ese valor' },
    });
  }

  // Error inesperado: el detalle va a la consola del servidor, nunca al cliente
  console.error(err);
  return res.status(500).json({
    error: { code: 'INTERNAL_SERVER_ERROR', message: 'Error interno del servidor' },
  });
}
