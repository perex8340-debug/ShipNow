const express = require('express');
const productRoutes = require('./routes/product.routes');
const userRoutes = require('./routes/user.routes');

const app = express();

app.use(express.json());
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});
app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada.' });
});

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);

  if (error.name === 'ValidationError') {
    return res.status(400).json({ error: 'Datos inválidos.', details: error.message });
  }
  if (error.code === 11000) {
    return res.status(409).json({ error: 'El recurso ya existe.' });
  }
  if (error.name === 'CastError') {
    return res.status(400).json({ error: 'El identificador proporcionado no es válido.' });
  }

  const status = Number.isInteger(error.status) ? error.status : 500;
  res.status(status).json({
    error: status >= 500 ? 'Error interno del servidor.' : error.message
  });
});

module.exports = app;
