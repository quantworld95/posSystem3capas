import express from 'express';
import clienteRoutes from './presentation/routes/clienteRoutes.js';
import productoRoutes from './presentation/routes/productoRoutes.js';
import ventaRoutes from './presentation/routes/ventaRoutes.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ ok: true, servicio: 'POS 3 capas' });
});

app.use('/api/clientes', clienteRoutes);
app.use('/api/productos', productoRoutes);
app.use('/api/ventas', ventaRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

app.use((err, req, res, next) => {
  const status = err.statusCode || 500;
  const message = status === 500 && process.env.NODE_ENV === 'production' ? 'Error interno' : err.message;
  if (status === 500) {
    console.error(err);
  }
  res.status(status).json({ error: message });
});

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});
