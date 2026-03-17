const { DataTypes } = require('sequelize');
const sequelize = require('../db'); // Importa la instancia de Sequelize

// Definición del modelo "Producto"
const Product = sequelize.define('Product', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false, // Campo obligatorio
  },
  description: {
    type: DataTypes.STRING,
    allowNull: true, // Campo opcional
  },
  price: {
    type: DataTypes.FLOAT,
  },
  stock: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
}, {
  timestamps: false, // Agrega createdAt y updatedAt automáticamente
});

module.exports = Product;