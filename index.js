'use strict';

const express = require('express');
const mongoose = require('mongoose');
const productoController = require('./controllers/productoController');

const app = express();
const PORT = 8080;

app.use(express.json());

mongoose.connect('mongodb://localhost:27017/producto')
  .then(() => {
    console.log('Conexión a la base de datos establecida');
  })
  .catch((err) => {
    console.error('Error de conexión a la base de datos:', err);
  });

// Definición de los 5 endpoints del CRUD
app.get('/api/producto', productoController.obtenerProductos);
app.get('/api/producto/:id', productoController.obtenerProductoPorId);
app.post('/api/producto', productoController.crearProducto);
app.put('/api/producto/:id', productoController.actualizarProducto);
app.delete('/api/producto/:id', productoController.eliminarProducto);

app.listen(PORT, () => {
  console.log(`API REST ejecutándose en http://localhost:${PORT}`);
});