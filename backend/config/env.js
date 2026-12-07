// Variables sin las cuales el servidor no puede funcionar
const REQUERIDAS = ['MONGO_URI', 'JWT_SECRET'];

export function validateEnv() {
  const faltantes = REQUERIDAS.filter((nombre) => !process.env[nombre]);

  if (faltantes.length > 0) {
    console.error(
      `Faltan variables de entorno: ${faltantes.join(', ')}. Revisá backend/.env (guiate con .env.example).`,
    );
    process.exit(1);
  }
}
