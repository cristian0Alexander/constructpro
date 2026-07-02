import { useEffect, useState } from "react";

import {
  obtenerMateriales,
  agregarMaterial,
  eliminarMaterial,
  actualizarMaterial,
} from "../services/materialesStorage";

function useMateriales() {

  const [materiales, setMateriales] = useState([]);

  useEffect(() => {
    setMateriales(obtenerMateriales());
  }, []);

  const crear = (material) => {
    setMateriales(agregarMaterial(material));
  };

  const eliminar = (id) => {
    setMateriales(eliminarMaterial(id));
  };

  const editar = (material) => {
    setMateriales(actualizarMaterial(material));
  };

  return {
    materiales,
    crear,
    eliminar,
    editar,
  };
}

export default useMateriales;