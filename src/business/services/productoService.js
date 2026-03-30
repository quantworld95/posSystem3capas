import * as productoRepository from '../../data/repositories/productoRepository.js';

function validarProducto(body, esCompleto = true) {
  if (esCompleto) {
    if (!body.nombre || typeof body.nombre !== 'string' || !body.nombre.trim()) {
      const err = new Error('El nombre del producto es obligatorio');
      err.statusCode = 400;
      throw err;
    }
    const precio = Number(body.precio);
    const stock = Number(body.stock);
    if (Number.isNaN(precio) || precio < 0) {
      const err = new Error('El precio debe ser un número mayor o igual a 0');
      err.statusCode = 400;
      throw err;
    }
    if (Number.isNaN(stock) || stock < 0 || !Number.isInteger(stock)) {
      const err = new Error('El stock debe ser un entero mayor o igual a 0');
      err.statusCode = 400;
      throw err;
    }
    return { nombre: body.nombre.trim(), precio, stock };
  }
  const patch = {};
  if (body.nombre !== undefined) {
    if (typeof body.nombre !== 'string' || !body.nombre.trim()) {
      const err = new Error('El nombre no puede estar vacío');
      err.statusCode = 400;
      throw err;
    }
    patch.nombre = body.nombre.trim();
  }
  if (body.precio !== undefined) {
    const precio = Number(body.precio);
    if (Number.isNaN(precio) || precio < 0) {
      const err = new Error('El precio debe ser un número mayor o igual a 0');
      err.statusCode = 400;
      throw err;
    }
    patch.precio = precio;
  }
  if (body.stock !== undefined) {
    const stock = Number(body.stock);
    if (Number.isNaN(stock) || stock < 0 || !Number.isInteger(stock)) {
      const err = new Error('El stock debe ser un entero mayor o igual a 0');
      err.statusCode = 400;
      throw err;
    }
    patch.stock = stock;
  }
  if (Object.keys(patch).length === 0) {
    const err = new Error('No hay campos para actualizar');
    err.statusCode = 400;
    throw err;
  }
  return patch;
}

export async function listarProductos() {
  return productoRepository.findAllProductos();
}

export async function obtenerProducto(id) {
  const producto = await productoRepository.findProductoById(id);
  if (!producto) {
    const err = new Error('Producto no encontrado');
    err.statusCode = 404;
    throw err;
  }
  return producto;
}

export async function registrarProducto(body) {
  const data = validarProducto(body, true);
  return productoRepository.createProducto(data);
}

export async function actualizarProducto(id, body) {
  await obtenerProducto(id);
  const data = validarProducto(body, false);
  return productoRepository.updateProducto(id, data);
}

export async function eliminarProducto(id) {
  await obtenerProducto(id);
  return productoRepository.deleteProducto(id);
}
