// Carga todos los datos al iniciar
window.onload = () => {
    fetch('/reparaciones')
      .then(res => res.json())
      .then(data => mostrarTabla(data))
      .catch(err => console.error('Error al cargar datos:', err));
  };
  
  function buscar() {
    const nombre = document.getElementById('clienteInput').value.trim();
    if (!nombre) return;
  
    fetch(`/reparaciones/buscar/${nombre}`)
      .then(res => res.json())
      .then(data => mostrarTabla(data))
      .catch(err => console.error('Error al buscar:', err));
  }
  
  function mostrarTabla(reparaciones) {
    const tbody = document.getElementById('tablaReparaciones');
    tbody.innerHTML = '';
  
    if (reparaciones.length === 0) {
      tbody.innerHTML = `<tr><td colspan="8" class="text-center">No se encontraron resultados</td></tr>`;
      return;
    }
  
    reparaciones.forEach(r => {
      const fila = `
        <tr>
          <td>${r.idReparacion}</td>
          <td>${r.fechaRecepcion.split('T')[0]}</td>
          <td>${r.nombreCliente}</td>
          <td>${r.tipoEquipo}</td>
          <td>${r.descripcionProblema}</td>
          <td>${r.estado}</td>
          <td>${r.costoEstimado ? `$ ${r.costoEstimado.toLocaleString('es-AR')}` : '-'}</td>
          <td>${r.pagado ? 'SI' : 'NO'}</td>
        </tr>`;
      tbody.innerHTML += fila;
    });
  }
  