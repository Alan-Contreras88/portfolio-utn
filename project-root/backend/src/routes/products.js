const express = require('express');
const router = express.Router();
const {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} = require('../controllers/product');

// Ruta para obtener todos los productos
router.get('/api/products', getAllProducts);

// Ruta para obtener un producto por ID
router.get('/api/products/:id', getProductById);

// Ruta para crear un nuevo producto
router.post('/api/products', createProduct);

// Ruta para actualizar un producto por ID
router.put('/api/products/:id', updateProduct);

// Ruta para eliminar un producto por ID
router.delete('/api/products/:id', deleteProduct);

module.exports = router;