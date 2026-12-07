import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const SALT_ROUNDS = 10;
const EMAIL_REGEX = /^\S+@\S+\.\S+$/;

// Respuesta de error con el formato del api-contract
function sendError(res, status, code, message) {
  return res.status(status).json({ error: { code, message } });
}

// Lo único que se devuelve del usuario: nunca la password
function toPublicUser(user) {
  return { id: user._id, name: user.name, email: user.email, role: user.role };
}

// POST /api/auth/register
export async function register(req, res) {
  // Solo tomamos estos 3 campos: si mandan "role", se ignora (siempre se crea como 'user')
  const { name, email, password } = req.body ?? {};

  // typeof evita que manden objetos como { "$gt": "" } (inyección NoSQL)
  if (typeof name !== 'string' || name.trim().length < 2) {
    return sendError(res, 400, 'BAD_REQUEST', 'El nombre debe tener al menos 2 caracteres');
  }
  if (typeof email !== 'string' || !EMAIL_REGEX.test(email)) {
    return sendError(res, 400, 'BAD_REQUEST', 'El email no es válido');
  }
  if (typeof password !== 'string' || password.length < 8) {
    return sendError(res, 400, 'BAD_REQUEST', 'La contraseña debe tener al menos 8 caracteres');
  }

  const emailNormalizado = email.trim().toLowerCase();
  const existe = await User.findOne({ email: emailNormalizado });
  if (existe) {
    return sendError(res, 409, 'CONFLICT', 'Ya existe una cuenta con ese email');
  }

  const hash = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await User.create({ name: name.trim(), email: emailNormalizado, password: hash });

  return res.status(201).json({ user: toPublicUser(user) });
}

// POST /api/auth/login
export async function login(req, res) {
  const { email, password } = req.body ?? {};

  if (typeof email !== 'string' || typeof password !== 'string') {
    return sendError(res, 400, 'BAD_REQUEST', 'Email y contraseña son obligatorios');
  }

  // select('+password') trae el hash, que por defecto está oculto (select: false)
  const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password');
  const coincide = user && (await bcrypt.compare(password, user.password));

  // Mismo mensaje si no existe el email o si la contraseña está mal:
  // así nadie puede averiguar qué emails están registrados
  if (!coincide) {
    return sendError(res, 401, 'UNAUTHORIZED', 'Email o contraseña incorrectos');
  }

  const token = jwt.sign({ id: user._id.toString(), role: user.role }, process.env.JWT_SECRET, {
    expiresIn: '8h',
  });

  return res.status(200).json({ token, user: toPublicUser(user) });
}

// GET /api/auth/me (protegida con verifyToken)
export async function me(req, res) {
  const user = await User.findById(req.user.id);
  if (!user) {
    return sendError(res, 404, 'NOT_FOUND', 'Usuario no encontrado');
  }
  return res.status(200).json({ user: toPublicUser(user) });
}
