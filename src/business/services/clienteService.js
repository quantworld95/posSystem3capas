import * as clienteRepository from '../../data/repositories/clienteRepository.js';

function validarNombre(nombre) {
  if (!nombre || typeof nombre !== 'string' || !nombre.trim()) {
    const err = new Error('El nombre del cliente es obligatorio');
    err.statusCode = 400;
    throw err;
  }
  return nombre.trim();
}

export async function listarClientes() {
  return clienteRepository.findAllClientes();
}

export async function obtenerCliente(id) {
  const cliente = await clienteRepository.findClienteById(id);
  if (!cliente) {
    const err = new Error('Cliente no encontrado');
    err.statusCode = 404;
    throw err;
  }
  return cliente;
}

export async function registrarCliente(body) {
  const nombre = validarNombre(body.nombre);
  return clienteRepository.createCliente({ nombre });
}

export async function actualizarCliente(id, body) {
  await obtenerCliente(id);
  const nombre = validarNombre(body.nombre);
  return clienteRepository.updateCliente(id, { nombre });
}

export async function eliminarCliente(id) {
  await obtenerCliente(id);
  return clienteRepository.deleteCliente(id);
}
