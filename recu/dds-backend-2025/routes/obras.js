const express = require("express");
const router = express.Router();
const { Op } = require("sequelize");
const Obra = require("../models/obraModel");

// GET /api/obra
router.get("/", async (req, res) => {
  try {
    const { Artista } = req.query;

    const where = Artista
      ? {
          Artista: {
            [Op.like]: `%${Artista}%`
          }
        }
      : {};

    const obras = await Obra.findAll({
      where,
      order: [["FechaIngreso", "ASC"]],
    });

    res.json(obras);
  } catch (error) {
    console.error("Error al obtener obras:", error);
    res.status(500).json({ error: "Error al obtener obras" });
  }
});

module.exports = router;
