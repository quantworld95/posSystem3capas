import prisma from '../../prisma/client.js';
import * as clienteRepository from '../../data/repositories/clienteRepository.js';
import * as productoRepository from '../../data/repositories/productoRepository.js';
import * as ventaRepository from '../../data/repositories/ventaRepository.js';

function validarItems(items) {
  if (!Array.isArray(items) || items.length === 0) {
    const err = new Error('Debe incluir al menos un ítem de venta');
    err.statusCode = 400;
    throw err;
  }
  for (const item of items) {
    const cantidad = Number(item.cantidad);
    const productoId = Number(item.productoId);
    if (Number.isNaN(productoId) || productoId < 1) {
      const err = new Error('Cada ítem debe tener productoId válido');
      err.statusCode = 400;
      throw err;
    }
    if (Number.isNaN(cantidad) || cantidad < 1 || !Number.isInteger(cantidad)) {
      const err = new Error('La cantidad debe ser un entero mayor a 0');
      err.statusCode = 400;
      throw err;
    }
  }
}

export async function listarVentas() {
  return ventaRepository.findAllNotasVenta();
}

export async function obtenerVenta(id) {
  const venta = await ventaRepository.findNotaVentaById(id);
  if (!venta) {
    const err = new Error('Nota de venta no encontrada');
    err.statusCode = 404;
    throw err;
  }
  return venta;
}

/**
 * Genera una venta: valida cliente, stock y precios; persiste nota, detalles y descuenta stock.
 * @param {{ clienteId: number, items: Array<{ productoId: number, cantidad: number }> }} payload
 */
export async function generarVenta(payload) {
  const clienteId = Number(payload.clienteId);
  if (Number.isNaN(clienteId) || clienteId < 1) {
    const err = new Error('clienteId es obligatorio y debe ser válido');
    err.statusCode = 400;
    throw err;
  }

  const items = payload.items;
  validarItems(items);

  const cliente = await clienteRepository.findClienteById(clienteId);
  if (!cliente) {
    const err = new Error('Cliente no encontrado');
    err.statusCode = 404;
    throw err;
  }

  const lineas = [];
  for (const item of items) {
    const producto = await productoRepository.findProductoById(item.productoId);
    if (!producto) {
      const err = new Error(`Producto ${item.productoId} no encontrado`);
      err.statusCode = 404;
      throw err;
    }
    if (producto.stock < item.cantidad) {
      const err = new Error(
        `Stock insuficiente para "${producto.nombre}" (disponible: ${producto.stock}, solicitado: ${item.cantidad})`
      );
      err.statusCode = 409;
      throw err;
    }
    const subtotal = producto.precio * item.cantidad;
    lineas.push({
      productoId: producto.id,
      cantidad: item.cantidad,
      precio: producto.precio,
      subtotal,
    });
  }

  const total = lineas.reduce((acc, l) => acc + l.subtotal, 0);

  return prisma.$transaction(async (tx) => {
    const nota = await ventaRepository.createNotaVenta(clienteId, total, tx);
    for (const linea of lineas) {
      await ventaRepository.createDetalleVenta(
        {
          notaVentaId: nota.id,
          productoId: linea.productoId,
          cantidad: linea.cantidad,
          precio: linea.precio,
        },
        tx
      );
      await productoRepository.decrementarStock(linea.productoId, linea.cantidad, tx);
    }
    return ventaRepository.findNotaVentaById(nota.id, tx);
  });
}
