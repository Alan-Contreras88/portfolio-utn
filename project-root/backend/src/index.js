const express = require('express');
const cors = require('cors');
const productRoutes = require('./routes/products');
const path = require('path');

const app = express();

// Middleware para habilitar CORS
app.use(cors());

// Middleware para parsear JSON
app.use(express.json());

// Rutas de productos
app.use(productRoutes);

// Servir el frontend desde la carpeta '../frontend'
const frontendPath = path.join(__dirname, '../frontend');
app.use(express.static(frontendPath));

// Iniciar el servidor
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});