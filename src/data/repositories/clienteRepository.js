import prisma from '../../prisma/client.js';

/**
 * @param {import('@prisma/client').Prisma.TransactionClient | typeof prisma} db
 */
export async function findAllClientes(db = prisma) {
  return db.cliente.findMany({ orderBy: { id: 'asc' } });
}

export async function findClienteById(id, db = prisma) {
  return db.cliente.findUnique({
    where: { id: Number(id) },
    include: { ventas: { select: { id: true, total: true } } },
  });
}

export async function createCliente(data, db = prisma) {
  return db.cliente.create({ data: { nombre: data.nombre } });
}

export async function updateCliente(id, data, db = prisma) {
  return db.cliente.update({
    where: { id: Number(id) },
    data: { nombre: data.nombre },
  });
}

export async function deleteCliente(id, db = prisma) {
  return db.cliente.delete({ where: { id: Number(id) } });
}
