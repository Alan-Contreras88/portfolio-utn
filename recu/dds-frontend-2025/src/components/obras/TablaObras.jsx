import React from "react";

function TablaObras({ obras }) {
  const formatearFecha = (fechaISO) => {
    const fecha = new Date(fechaISO);
    return fecha.toLocaleDateString("es-AR");
  };

  const formatearValor = (valor) => {
    return `$${parseFloat(valor).toFixed(2)}`;
  };

  return (
    <table className="table table-bordered table-striped">
      <thead className="table-dark">
        <tr>
          <th>ID</th>
          <th>Título</th>
          <th>Artista</th>
          <th>Fecha de Ingreso</th>
          <th>Valor Estimado</th>
          <th>En Exhibición</th>
        </tr>
      </thead>
      <tbody>
        {obras.map((obra) => (
          <tr key={obra.IdObra}>
            <td>{obra.IdObra}</td>
            <td>{obra.Titulo}</td>
            <td>{obra.Artista}</td>
            <td>{formatearFecha(obra.FechaIngreso)}</td>
            <td>{formatearValor(obra.ValorEstimadoPesos)}</td>
            <td>{obra.EnExhibicion ? "Sí" : "No"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export { TablaObras };
