//Vamos a configurar y exportar una base de datos SQLite usando Sequelize

//Importamos sequelize y path
const { Sequelize } = require('sequelize');
const path = require('path');

//Configuramos el sequelize para usar SQLite como base de datos local
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: path.join(__dirname, 'base.db'), // aca guardamos la base de datos local en el archivo base.db
    logging: false, //Desactivamos el loggin para que no se imprimas las consultas en la consola
    });

module.exports = sequelize; //Expostamos la conexcion para que la usemos en otras partes del proyecto
