import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { validateEnv } from '../config/env.js';
import Product from '../models/Product.js';
import User from '../models/User.js';

// Usuarios 100% ficticios (Ley 25.326): dominio .test, que no existe en internet
const usuarios = [
  {
    name: 'Admin Cava & Tabla',
    email: 'admin@cava-y-tabla.test',
    password: 'AdminPassword123!',
    role: 'admin',
  },
  {
    name: 'Usuario Prueba',
    email: 'usuario@cava-y-tabla.test',
    password: 'Password123!',
    role: 'user',
  },
];

// Los 12 productos de docs/catalogo-base.md
const productos = [
  {
    name: 'Malbec de Altura Quebrada 750ml',
    price: 18500,
    category: 'vinos-cava',
    rubro: 'vinoteca',
    description:
      'Nariz: ciruela madura, violetas y un toque de pimienta. Paladar: taninos firmes y la frescura de la altura. Final: largo, con notas de roble francés.',
    image: 'assets/img/malbec.webp',
    origen: 'Quebrada de Humahuaca, Jujuy',
    graduacionOMaduracion: '14.2% vol.',
    maridajeSugerido: 'Quesos duros y jamón crudo',
    stock: 24,
  },
  {
    name: 'Torrontés Jujeño Cosecha Tardía',
    price: 14200,
    category: 'vinos-cava',
    rubro: 'vinoteca',
    description:
      'Nariz: flores blancas, durazno y miel. Paladar: dulce y equilibrado por una acidez vibrante. Final: fresco y muy perfumado.',
    image: 'assets/img/torrontes.webp',
    origen: 'Quebrada de Humahuaca, Jujuy',
    graduacionOMaduracion: '11.5% vol.',
    maridajeSugerido: 'Queso azul y postres con frutos secos',
    stock: 18,
  },
  {
    name: 'Cabernet Franc Reserva',
    price: 21900,
    category: 'vinos-cava',
    rubro: 'vinoteca',
    description:
      'Nariz: pimiento asado, frutos negros y hierbas del monte. Paladar: cuerpo medio y taninos sedosos. Final: especiado, con 12 meses de barrica.',
    image: 'assets/img/cabernet.webp',
    origen: 'Valle de Cafayate, Salta',
    graduacionOMaduracion: '14.5% vol.',
    maridajeSugerido: 'Pategrás reserva y salame picado grueso',
    stock: 15,
  },
  {
    name: 'Espumante Extra Brut',
    price: 16800,
    category: 'vinos-cava',
    rubro: 'vinoteca',
    description:
      'Nariz: manzana verde, pan tostado y cítricos. Paladar: burbuja fina y persistente. Final: seco y refrescante, ideal para brindar.',
    image: 'assets/img/espumante.webp',
    origen: 'Valle de Uco, Mendoza',
    graduacionOMaduracion: '12.5% vol.',
    maridajeSugerido: 'Queso brie y tablas para compartir',
    stock: 20,
  },
  {
    name: 'Queso de Cabra Estacionado 250g',
    price: 9600,
    category: 'quesos-artesanales',
    rubro: 'queseria',
    description:
      'Textura: firme y cremosa cerca de la corteza. Sabor: láctico y levemente ácido, con aroma a pasturas de altura. Hecho con leche de cabras de la Quebrada.',
    image: 'assets/img/queso-cabra.webp',
    origen: 'Quebrada de Humahuaca, Jujuy',
    graduacionOMaduracion: '4 meses estacionado',
    maridajeSugerido: 'Torrontés y vinos blancos frescos',
    stock: 30,
  },
  {
    name: 'Provoleta Ahumada Artesanal',
    price: 7400,
    category: 'quesos-artesanales',
    rubro: 'queseria',
    description:
      'Textura: semidura, se funde sin perder la forma. Sabor: ahumado suave a leña con un toque picante. Lista para la parrilla con orégano.',
    image: 'assets/img/provoleta.webp',
    origen: 'Suipacha, Buenos Aires',
    graduacionOMaduracion: 'Ahumado natural, 60 días',
    maridajeSugerido: 'Malbec joven, ideal a la parrilla',
    stock: 25,
  },
  {
    name: 'Queso Brie de Granja 200g',
    price: 8900,
    category: 'quesos-artesanales',
    rubro: 'queseria',
    description:
      'Textura: corteza blanca aterciopelada y centro untuoso. Sabor: manteca y hongos frescos, con un final suave. Sacalo de la heladera media hora antes.',
    image: 'assets/img/brie.webp',
    origen: 'Tandil, Buenos Aires',
    graduacionOMaduracion: 'Madurado 45 días',
    maridajeSugerido: 'Espumante extra brut',
    stock: 16,
  },
  {
    name: 'Pategrás Reserva 300g',
    price: 10500,
    category: 'quesos-artesanales',
    rubro: 'queseria',
    description:
      'Textura: compacta, con pequeños ojos. Sabor: intenso y algo picante gracias a sus 6 meses de estacionamiento. Ideal en cubos para picar.',
    image: 'assets/img/pategras.webp',
    origen: 'Villa María, Córdoba',
    graduacionOMaduracion: '6 meses estacionado',
    maridajeSugerido: 'Cabernet franc y Malbec de altura',
    stock: 22,
  },
  {
    name: 'Jamón Crudo Reserva 200g',
    price: 11800,
    category: 'fiambres-tablas',
    rubro: 'queseria',
    description:
      'Textura: lonjas finas que se deshacen en la boca. Sabor: salado justo y notas dulces, de un curado de 12 meses en el clima seco de Colonia Caroya.',
    image: 'assets/img/jamon-crudo.webp',
    origen: 'Colonia Caroya, Córdoba',
    graduacionOMaduracion: 'Curado 12 meses',
    maridajeSugerido: 'Malbec de altura y espumante',
    stock: 20,
  },
  {
    name: 'Salame Picado Grueso 250g',
    price: 8200,
    category: 'fiambres-tablas',
    rubro: 'queseria',
    description:
      'Textura: grano grueso y firme. Sabor: cerdo, pimienta en grano y ajo, con el punto justo del curado tradicional de Tandil.',
    image: 'assets/img/salame.webp',
    origen: 'Tandil, Buenos Aires',
    graduacionOMaduracion: 'Curado 90 días',
    maridajeSugerido: 'Cabernet franc y vinos tintos intensos',
    stock: 28,
  },
  {
    name: 'Tabla Degustación para 2 Personas',
    price: 24500,
    category: 'fiambres-tablas',
    rubro: 'queseria',
    description:
      'Selección para dos: queso de cabra, pategrás, brie, jamón crudo y salame, con frutos secos, aceitunas y pan de campo. Lista para abrir un vino.',
    image: 'assets/img/tabla-2.webp',
    origen: 'Elaboración propia, San Salvador de Jujuy',
    graduacionOMaduracion: 'Selección de quesos y fiambres curados (60 a 180 días)',
    maridajeSugerido: 'Malbec de altura o espumante',
    stock: 10,
  },
  {
    name: 'Tabla Criolla de Altura para 4',
    price: 42000,
    category: 'fiambres-tablas',
    rubro: 'queseria',
    description:
      'Para compartir entre cuatro: quesos de cabra de la Quebrada, provoleta, fiambres curados, dulce de cayote, nueces y pan casero.',
    image: 'assets/img/tabla-4.webp',
    origen: 'Elaboración propia con productos de la Quebrada, Jujuy',
    graduacionOMaduracion: 'Quesos de cabra estacionados y fiambres curados (90 días)',
    maridajeSugerido: 'Malbec y Cabernet franc de altura',
    stock: 8,
  },
];

async function seed() {
  validateEnv();
  await connectDB();

  // Productos: se borran y se vuelven a cargar → siempre quedan exactamente los 12 del catálogo
  await Product.deleteMany({});
  await Product.insertMany(productos);

  // Usuarios: "upsert" por email → si existe lo actualiza, si no existe lo crea.
  // Así no se duplican y no se borran los usuarios que se registraron por la API.
  for (const usuario of usuarios) {
    const hash = await bcrypt.hash(usuario.password, 10);
    await User.findOneAndUpdate(
      { email: usuario.email },
      { name: usuario.name, email: usuario.email, password: hash, role: usuario.role },
      { upsert: true, runValidators: true },
    );
  }

  console.log(`Seed OK: ${productos.length} productos y ${usuarios.length} usuarios de prueba.`);
}

try {
  await seed();
} catch (error) {
  console.error('Error en el seed:', error.message);
  process.exitCode = 1;
} finally {
  // Cerramos la conexión para que el script termine (si no, Node queda esperando)
  await mongoose.disconnect();
}
