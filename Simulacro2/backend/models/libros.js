// models/libros.js
const { DataTypes } = require('sequelize');
const sequelize = require('../data/database'); // Importamos la conexión a la base de datos

// Definimos el modelo Libro
const Libro = sequelize.define('Libro', {
  IdLibro: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true, // Auto-incremental
  },
  Titulo: {
    type: DataTypes.STRING,
    allowNull: false, // Campo obligatorio
  },
  Autor: {
    type: DataTypes.STRING,
    allowNull: false, // Campo obligatorio
  },
  AnioPublicacion: {
    type: DataTypes.INTEGER,
    allowNull: false, // Campo obligatorio
  },
}, {
  tableName: 'Libro', // Nombre de la tabla en la base de datos
  timestamps: false, // No se usarán campos de timestamps (createdAt, updatedAt)
});

module.exports = Libro; // Exportamos el modelo para usarlo en otras partes del proyecto