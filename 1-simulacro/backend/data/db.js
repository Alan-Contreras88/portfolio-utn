const { Sequelize } = require("sequelize");

const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: "./data/base.db", // ruta relativa al proyecto
});

module.exports = sequelize;
