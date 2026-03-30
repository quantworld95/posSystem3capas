import * as productoService from '../../business/services/productoService.js';

export async function listar(req, res, next) {
  try {
    const data = await productoService.listarProductos();
    res.json(data);
  } catch (err) {
    next(err);
  }
}

export async function obtenerPorId(req, res, next) {
  try {
    const data = await productoService.obtenerProducto(req.params.id);
    res.json(data);
  } catch (err) {
    next(err);
  }
}

export async function crear(req, res, next) {
  try {
    const data = await productoService.registrarProducto(req.body);
    res.status(201).json(data);
  } catch (err) {
    next(err);
  }
}

export async function actualizar(req, res, next) {
  try {
    const data = await productoService.actualizarProducto(req.params.id, req.body);
    res.json(data);
  } catch (err) {
    next(err);
  }
}

export async function eliminar(req, res, next) {
  try {
    await productoService.eliminarProducto(req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
