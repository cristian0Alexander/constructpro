import { useEffect, useState } from "react";

import {
  obtenerManoObra,
  agregarTrabajador,
  eliminarTrabajador,
  actualizarTrabajador,
} from "../services/manoObraStorage";

function useManoObra() {
  const [trabajadores, setTrabajadores] = useState([]);

  useEffect(() => {
    setTrabajadores(obtenerManoObra());
  }, []);

  const crear = (trabajador) => {
    setTrabajadores(
      agregarTrabajador(trabajador)
    );
  };

  const eliminar = (id) => {
    setTrabajadores(
      eliminarTrabajador(id)
    );
  };

  const editar = (trabajador) => {
    setTrabajadores(
      actualizarTrabajador(trabajador)
    );
  };

  return {
    trabajadores,
    crear,
    eliminar,
    editar,
  };
}

export default useManoObra;