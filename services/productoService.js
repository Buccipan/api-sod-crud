'use strict';

const Producto = require('../models/producto');

// 1. Obtener TODOS los productos (ejercicio final)
async function obtenerProductos() {
  try {
    return await Producto.find();
  } catch (err) {
    throw new Error(`Error al obtener los productos: ${err}`);
  }
}

// 2. Obtener UN producto por su _id
async function obtenerProductoPorId(id) {
  try {
    return await Producto.findById(id);
  } catch (err) {
    throw new Error(`Error al obtener el producto: ${err}`);
  }
}

// 3. Crear y guardar un producto nuevo
async function crearProducto(datosProducto) {
  try {
    const producto = new Producto(datosProducto);
    return await producto.save();
  } catch (err) {
    throw new Error(`Error al crear el producto: ${err}`);
  }
}

// 4. Actualizar un producto existente ({ new: true } devuelve el objeto ya modificado)
async function actualizarProducto(id, datosProducto) {
  try {
    return await Producto.findByIdAndUpdate(id, datosProducto, { new: true });
  } catch (err) {
    throw new Error(`Error al actualizar el producto: ${err}`);
  }
}

// 5. Eliminar un producto por su _id (ejercicio final)
async function eliminarProducto(id) {
  try {
    return await Producto.findByIdAndDelete(id);
  } catch (err) {
    throw new Error(`Error al eliminar el producto: ${err}`);
  }
}

module.exports = {
  obtenerProductos,
  obtenerProductoPorId,
  crearProducto,
  actualizarProducto,
  eliminarProducto
};