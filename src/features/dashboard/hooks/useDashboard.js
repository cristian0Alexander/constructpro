import { useMemo } from "react";

function useDashboard(clientes = []) {

  const estadisticas = useMemo(() => ({
    clientes: clientes.length,
    materiales: 0,
    presupuestos: 0,
    proyectos: 0,
  }), [clientes]);

  return estadisticas;
}

export default useDashboard;