// backend/server.js

// Importar las dependencias
const express = require('express');
const cors = require('cors');

// Crear una instancia de Express
const app = express();
const PORT = process.env.PORT || 3001; // El puerto en el que correrá el servidor

// Middleware
app.use(cors()); // Habilitar CORS para todas las rutas
app.use(express.json()); // Parsear cuerpos de petición JSON

// Ruta POST para recibir los datos del perfil de gamer
app.post('/api/profile', (req, res) => {
console.log("Datos del perfil recibidos en el backend:");
console.log(req.body);
  // Responder al cliente con un mensaje de éxito
  res.status(200).json({ message: "Perfil recibido exitosamente!", data: req.body });
});

// Iniciar el servidor
app.listen(PORT, () => {
console.log(`Servidor corriendo en http://localhost:${PORT}`);
});



