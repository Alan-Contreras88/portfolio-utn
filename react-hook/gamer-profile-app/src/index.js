import React from 'react';
import ReactDOM from 'react-dom/client';  // Esto es correcto si usas React 18+
import 'bootstrap/dist/css/bootstrap.min.css';  // Aquí importas el CSS de Bootstrap
import App from './App';
import reportWebVitals from './reportWebVitals';

// Crear el nodo raíz para renderizar la aplicación
const root = ReactDOM.createRoot(document.getElementById('root'));

// Renderizar el componente App dentro de root
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Si deseas medir el rendimiento de tu app (opcional)
reportWebVitals();

