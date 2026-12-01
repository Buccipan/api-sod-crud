'use strict';

const productoService = require('../services/productoService');

async function obtenerProductos(req, res) {
  try {
    const productos = await productoService.obtenerProductos();
    res.status(200).send({ productos });
  } catch (err) {
    res.status(500).send({ mensaje: `Error al realizar la petición: ${err.message}` });
  }
}

async function obtenerProductoPorId(req, res) {
  const productoId = req.params.id;
  try {
    const producto = await productoService.obtenerProductoPorId(productoId);
    if (!producto) {
      return res.status(404).send({ mensaje: 'El producto no existe' });
    }
    res.status(200).send({ producto });
  } catch (err) {
    res.status(500).send({ mensaje: `Error al realizar la petición: ${err.message}` });
  }
}

async function crearProducto(req, res) {
  console.log('POST /api/producto', req.body);
  try {
    const productoStored = await productoService.crearProducto(req.body);
    res.status(200).send({ producto: productoStored });
  } catch (err) {
    res.status(500).send({ mensaje: `Error al salvar en la base de datos: ${err.message}` });
  }
}

async function actualizarProducto(req, res) {
  console.log('PUT /api/producto/:id', req.body);
  const productoId = req.params.id;
  const update = req.body;
  try {
    const productoUpdated = await productoService.actualizarProducto(productoId, update);
    if (!productoUpdated) {
      return res.status(404).send({ mensaje: 'El producto no existe' });
    }
    res.status(200).send({ producto: productoUpdated });
  } catch (err) {
    res.status(500).send({ mensaje: `Error al actualizar el producto: ${err.message}` });
  }
}

async function eliminarProducto(req, res) {
  console.log('DELETE /api/producto/:id', req.params.id);
  const productoId = req.params.id;
  try {
    const productoDeleted = await productoService.eliminarProducto(productoId);
    if (!productoDeleted) {
      return res.status(404).send({ mensaje: 'El producto no existe' });
    }
    res.status(200).send({ mensaje: 'Producto eliminado correctamente', producto: productoDeleted });
  } catch (err) {
    res.status(500).send({ mensaje: `Error al eliminar el producto: ${err.message}` });
  }
}

module.exports = {
  obtenerProductos,
  obtenerProductoPorId,
  crearProducto,
  actualizarProducto,
  eliminarProducto
};