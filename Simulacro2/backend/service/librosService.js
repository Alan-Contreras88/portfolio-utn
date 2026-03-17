const Libro = require('../models/libros'); // Importamos el modelo de libros

// Servicio para obtener todos los libros
const getAllLibros = async () => {
  return await Libro.findAll(); // Devuelve todos los registros de la tabla Libro
};

// Servicio para buscar libros por título
const searchLibrosByTitle = async (title) => {
  return await Libro.findAll({
    where: {
      Titulo: {
        [require('sequelize').Op.like]: `%${title}%`, // Búsqueda parcial (case-insensitive)
      },
    },
  });
};

// Servicio para eliminar un libro por ID
const deleteLibroById = async (id) => {
  const libro = await Libro.findByPk(id); // Busca el libro por su ID
  if (!libro) {
    throw new Error('Libro no encontrado'); // Lanza un error si no existe
  }
  await libro.destroy(); // Elimina el libro
  return libro; // Devuelve el libro eliminado
};

module.exports = {
  getAllLibros,
  searchLibrosByTitle,
  deleteLibroById,
};