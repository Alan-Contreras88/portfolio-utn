const express = require('express');
const router = express.Router();
const { GetAll, getAllByCliente } = require('../services/reparacionesService');

// Obtener todas las reparaciones
router.get('/reparaciones', async (req, res) => {
  try {
    const datos = await GetAll();
    res.json(datos);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener reparaciones' });
  }
});

// Buscar reparaciones por nombre de cliente
router.get('/reparaciones/buscar/:cliente', async (req, res) => {
  try {
    const cliente = req.params.cliente;
    const datos = await getAllByCliente(cliente);
    res.json(datos);
  } catch (error) {
    res.status(500).json({ error: 'Error en la búsqueda' });
  }
});

module.exports = router;


