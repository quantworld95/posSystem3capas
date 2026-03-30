import * as ventaService from '../../business/services/ventaService.js';

export async function listar(req, res, next) {
  try {
    const data = await ventaService.listarVentas();
    res.json(data);
  } catch (err) {
    next(err);
  }
}

export async function obtenerPorId(req, res, next) {
  try {
    const data = await ventaService.obtenerVenta(req.params.id);
    res.json(data);
  } catch (err) {
    next(err);
  }
}

export async function generar(req, res, next) {
  try {
    const data = await ventaService.generarVenta(req.body);
    res.status(201).json(data);
  } catch (err) {
    next(err);
  }
}
