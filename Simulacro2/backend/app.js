///Importamos las dependencias
const express = require('express');
const app = express();
const sequelize = require('./data/database');
const librosRoutes = require('./routes/libros');
const cors = require('cors');
const Libros = require('./models/libros');

//Configuramos el servidor Express
app.use(cors()); // Habilita CORS, permitiendo que el servidor reciba solicitudes de diferentes dominios.
app.use(express.json()); // Middleware que convierte las solicitudes HTTP entrantes con formato JSON en un objeto JavaScript accesible.
app.use('/api/libros', librosRoutes); // Cualquier solicitud a /api/libros será dirigida al archivo de rutas librosRoutes.

sequelize.sync({ force: true }).then(async () => { // Sincroniza los modelos definidos con la base de datos. force:true hace que se reinicie la tabla cada vez que sea inicializada
    const librosIniciales = []; 

    for (let i = 1; i <= 40; i++) {
        librosIniciales.push({
            Titulo: `Libro ${i}`, // Corregido: Coincide con el modelo
            Autor: `Autor ${i}`, // Corregido: Coincide con el modelo
            AnioPublicacion: 1990 + (i % 30), // Corregido: Coincide con el modelo
        });
    }
    await Libros.bulkCreate(librosIniciales); // Creamos el array que tenga 40 registros
    app.listen(3000, () => {
        console.log('Server is running on port 3000');
        console.log('40 libros creados correctamente');
    });
}).catch((error) => {
    console.error('Error al sincronizar la base de datos:', error);
});