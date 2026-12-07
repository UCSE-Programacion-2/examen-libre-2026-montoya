import dns from 'node:dns';
import mongoose from 'mongoose';

// En algunas redes de Windows Node no logra resolver los registros SRV de Atlas
// (mongodb+srv://). Usamos DNS públicos (Google y Cloudflare) para evitarlo.
dns.setServers(['8.8.8.8', '1.1.1.1']);

export async function connectDB() {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB conectado: ${conn.connection.host}`);
  } catch (error) {
    // Mostramos solo el mensaje, nunca la URI (podría contener la contraseña)
    console.error('Error al conectar con MongoDB:', error.message);
    process.exit(1);
  }
}
