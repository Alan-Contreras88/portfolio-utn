import React, { useEffect, useState } from "react";
import axios from "axios";
import { TablaObras } from "./TablaObras";

function Obras() {
  const [obras, setObras] = useState([]);
  const [artistaBuscar, setArtistaBuscar] = useState("");

  const obtenerObras = (filtro = "") => {
    const url = filtro
      ? `/api/obra?Artista=${encodeURIComponent(filtro)}`
      : "/api/obra";

    axios
  .get(url)
  .then((res) => {
    console.log("Respuesta del backend:", res.data);
    setObras(res.data);
  })
  .catch((err) => console.error("Error al obtener obras:", err));

  };

  useEffect(() => {
    obtenerObras();
  }, []);

  const handleBuscar = () => {
    obtenerObras(artistaBuscar.trim());
  };

  const handleInputChange = (e) => {
    setArtistaBuscar(e.target.value);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleBuscar();
  };

  return (
    <div className="container mt-4">
      <h2>Listado de Obras</h2>

      <div className="row mb-3">
        <div className="col-md-4">
          <label htmlFor="inputArtista" className="form-label">
            Artista
          </label>
          <input
            id="inputArtista"
            type="text"
            className="form-control"
            value={artistaBuscar}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            placeholder="Buscar por artista"
          />
        </div>
        <div className="col-md-2 d-flex align-items-end">
          <button className="btn btn-primary w-100" onClick={handleBuscar}>
            Buscar
          </button>
        </div>
      </div>

      <TablaObras obras={Array.isArray(obras) ? obras : []} />

    </div>
  );
}

export { Obras };


