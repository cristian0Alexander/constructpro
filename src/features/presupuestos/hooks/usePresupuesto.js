import { useContext } from "react";
import PresupuestoContext from "../context/PresupuestoContext";

function usePresupuesto() {
  return useContext(PresupuestoContext);
}

export default usePresupuesto;