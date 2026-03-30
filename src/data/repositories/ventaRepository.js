import prisma from '../../prisma/client.js';

export async function findAllNotasVenta(db = prisma) {
  return db.notaVenta.findMany({
    orderBy: { id: 'desc' },
    include: {
      cliente: { select: { id: true, nombre: true } },
      detalles: { include: { producto: { select: { id: true, nombre: true } } } },
    },
  });
}

export async function findNotaVentaById(id, db = prisma) {
  return db.notaVenta.findUnique({
    where: { id: Number(id) },
    include: {
      cliente: true,
      detalles: { include: { producto: true } },
    },
  });
}

export async function createNotaVenta(clienteId, total, db = prisma) {
  return db.notaVenta.create({
    data: {
      clienteId: Number(clienteId),
      total: Number(total),
    },
  });
}

export async function createDetalleVenta(
  { notaVentaId, productoId, cantidad, precio },
  db = prisma
) {
  return db.detalleVenta.create({
    data: {
      notaVentaId: Number(notaVentaId),
      productoId: Number(productoId),
      cantidad: Number(cantidad),
      precio: Number(precio),
    },
  });
}
