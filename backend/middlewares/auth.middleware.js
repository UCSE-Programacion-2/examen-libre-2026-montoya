import jwt from 'jsonwebtoken';

// Verifica que la petición traiga un JWT válido: "Authorization: Bearer <token>"
export function verifyToken(req, res, next) {
  const header = req.headers.authorization ?? '';
  const [tipo, token] = header.split(' ');

  if (tipo !== 'Bearer' || !token) {
    return res.status(401).json({
      error: { code: 'UNAUTHORIZED', message: 'Falta el token de autenticación' },
    });
  }

  try {
    // Si la firma no coincide o el token expiró, jwt.verify lanza un error
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: payload.id, role: payload.role };
    return next();
  } catch {
    return res.status(401).json({
      error: { code: 'UNAUTHORIZED', message: 'Token inválido o expirado' },
    });
  }
}

// Se usa DESPUÉS de verifyToken: necesita que req.user ya exista
export function requireAdmin(req, res, next) {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({
      error: { code: 'FORBIDDEN', message: 'Se requieren permisos de administrador' },
    });
  }
  return next();
}
