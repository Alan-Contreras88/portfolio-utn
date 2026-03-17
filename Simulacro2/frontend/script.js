// Referencias a los elementos del DOM
const searchInput = document.getElementById('searchInput');
const searchButton = document.getElementById('searchButton');
const booksTableBody = document.getElementById('booksTableBody');
const messageDiv = document.getElementById('message');

// URL base del backend
const API_URL = 'http://localhost:3000/api/libros';

// Función para obtener y mostrar todos los libros
async function fetchBooks(search = '') {
  try {
    const response = await fetch(`${API_URL}?search=${search}`);
    if (!response.ok) throw new Error('Error al obtener los libros');
    const books = await response.json();

    // Limpiar la tabla y mensajes
    booksTableBody.innerHTML = '';
    messageDiv.textContent = '';

    if (books.length === 0) {
      messageDiv.textContent = 'No se encontraron libros.';
      return;
    }

    // Insertar los libros en la tabla
    books.forEach(book => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${book.IdLibro}</td>
        <td>${book.Titulo}</td>
        <td>${book.Autor}</td>
        <td>${book.AnioPublicacion}</td>
        <td>
          <button class="btn btn-danger btn-sm" onclick="deleteBook(${book.IdLibro})">Eliminar</button>
        </td>
      `;
      booksTableBody.appendChild(row);
    });
  } catch (error) {
    messageDiv.textContent = 'Error al cargar los libros.';
    console.error(error);
  }
}

// Función para eliminar un libro
async function deleteBook(id) {
  if (!confirm('¿Estás seguro de que deseas eliminar este libro?')) return;

  try {
    const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if (!response.ok) throw new Error('Error al eliminar el libro');
    messageDiv.textContent = 'Libro eliminado correctamente.';
    fetchBooks(); // Actualizar la tabla después de eliminar
  } catch (error) {
    messageDiv.textContent = 'Error al eliminar el libro.';
    console.error(error);
  }
}

// Evento para buscar libros
searchButton.addEventListener('click', () => {
  const searchTerm = searchInput.value.trim();
  fetchBooks(searchTerm);
});

// Cargar todos los libros al cargar la página
fetchBooks();