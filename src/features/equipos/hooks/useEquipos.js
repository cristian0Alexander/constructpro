import { useEffect, useState } from "react";

import {
  obtenerEquipos,
  agregarEquipo,
  eliminarEquipo,
  actualizarEquipo,
} from "../services/equiposStorage";

function useEquipos() {
  const [equipos, setEquipos] = useState([]);

  useEffect(() => {
    setEquipos(obtenerEquipos());
  }, []);

  const crear = (equipo) => {
    setEquipos(
      agregarEquipo(equipo)
    );
  };

  const eliminar = (id) => {
    setEquipos(
      eliminarEquipo(id)
    );
  };

  const editar = (equipo) => {
    setEquipos(
      actualizarEquipo(equipo)
    );
  };

  return {
    equipos,
    crear,
    eliminar,
    editar,
  };
}

export default useEquipos;