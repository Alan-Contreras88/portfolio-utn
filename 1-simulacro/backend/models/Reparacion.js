const { DataTypes } = require('sequelize');
const sequelize = require('../data/db'); // Ruta al archivo donde creaste la instancia de Sequelize

const Reparacion = sequelize.define('Reparacion', {
  idReparacion: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  fechaRecepcion: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  nombreCliente: {
    type: DataTypes.STRING(50),
    allowNull: false,
  },
  tipoEquipo: {
    type: DataTypes.STRING(30),
    allowNull: false,
  },
  descripcionProblema: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  estado: {
    type: DataTypes.STRING(25),
    allowNull: false,
  },
  costoEstimado: {
    type: DataTypes.DECIMAL,
    allowNull: true,
  },
  pagado: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  },
}, {
  tableName: 'reparaciones', // Opcional, le da un nombre a la tabla en la base de datos
  timestamps: false // Opcional, evita que Sequelize agregue createdAt y updatedAt
});

module.exports = Reparacion;
