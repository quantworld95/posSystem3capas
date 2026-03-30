import * as clienteService from '../../business/services/clienteService.js';

export async function listar(req, res, next) {
  try {
    const data = await clienteService.listarClientes();
    res.json(data);
  } catch (err) {
    next(err);
  }
}

export async function obtenerPorId(req, res, next) {
  try {
    const data = await clienteService.obtenerCliente(req.params.id);
    res.json(data);
  } catch (err) {
    next(err);
  }
}

export async function crear(req, res, next) {
  try {
    const data = await clienteService.registrarCliente(req.body);
    res.status(201).json(data);
  } catch (err) {
    next(err);
  }
}

export async function actualizar(req, res, next) {
  try {
    const data = await clienteService.actualizarCliente(req.params.id, req.body);
    res.json(data);
  } catch (err) {
    next(err);
  }
}

export async function eliminar(req, res, next) {
  try {
    await clienteService.eliminarCliente(req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
