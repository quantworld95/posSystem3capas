import prisma from '../../prisma/client.js';

export async function findAllProductos(db = prisma) {
  return db.producto.findMany({ orderBy: { id: 'asc' } });
}

export async function findProductoById(id, db = prisma) {
  return db.producto.findUnique({ where: { id: Number(id) } });
}

export async function createProducto(data, db = prisma) {
  return db.producto.create({
    data: {
      nombre: data.nombre,
      precio: Number(data.precio),
      stock: Number(data.stock),
    },
  });
}

export async function updateProducto(id, data, db = prisma) {
  const patch = {};
  if (data.nombre !== undefined) patch.nombre = data.nombre;
  if (data.precio !== undefined) patch.precio = Number(data.precio);
  if (data.stock !== undefined) patch.stock = Number(data.stock);
  return db.producto.update({
    where: { id: Number(id) },
    data: patch,
  });
}

export async function deleteProducto(id, db = prisma) {
  return db.producto.delete({ where: { id: Number(id) } });
}

export async function decrementarStock(productoId, cantidad, db = prisma) {
  return db.producto.update({
    where: { id: Number(productoId) },
    data: { stock: { decrement: Number(cantidad) } },
  });
}
