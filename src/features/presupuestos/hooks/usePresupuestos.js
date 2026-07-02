import { useEffect, useState } from "react";

import {
  obtenerPresupuestos,
  agregarPresupuesto,
  actualizarPresupuesto,
  eliminarPresupuesto,
  duplicarPresupuesto,
  guardarPresupuestoActivo,
} from "../services/presupuestosStorage";

function usePresupuestos() {
  const [presupuestos, setPresupuestos] = useState([]);

  const cargar = () => {
    setPresupuestos(obtenerPresupuestos());
  };

  useEffect(() => {
    cargar();
  }, []);

  const crear = (presupuesto) => {
    agregarPresupuesto(presupuesto);
    cargar();
  };

  const actualizar = (presupuesto) => {
    actualizarPresupuesto(presupuesto);
    cargar();
  };

  const eliminar = (id) => {
    eliminarPresupuesto(id);
    cargar();
  };

  const duplicar = (id) => {
    duplicarPresupuesto(id);
    cargar();
  };

  const abrir = (id) => {
    guardarPresupuestoActivo(id);
  };

  return {
    presupuestos,
    crear,
    actualizar,
    eliminar,
    duplicar,
    abrir,
    recargar: cargar,
  };
}

export default usePresupuestos;