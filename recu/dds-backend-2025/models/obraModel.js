const { DataTypes } = require("sequelize");
const sequelize = require("./configurarSequelize");

const Obra = sequelize.define("Obra", {
  IdObra: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  Titulo: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  Artista: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  FechaIngreso: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  ValorEstimadoPesos: {
    type: DataTypes.DECIMAL(15, 2),
    allowNull: false,
  },
  EnExhibicion: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
  },
}, {
  tableName: "Obras",
  timestamps: false,
});

module.exports = Obra;
