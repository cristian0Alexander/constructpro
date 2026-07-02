import { useState } from "react";
import { AppContext } from "./AppContext";

function AppProvider({ children }) {

  const [clientes, setClientes] = useState([]);

  const [materiales, setMateriales] = useState([]);

  const [presupuestos, setPresupuestos] = useState([]);

  const [empresa, setEmpresa] = useState({
    nombre: "",
    telefono: "",
    correo: "",
    direccion: "",
    logo: ""
  });

  return (
    <AppContext.Provider
      value={{
        clientes,
        setClientes,
        materiales,
        setMateriales,
        presupuestos,
        setPresupuestos,
        empresa,
        setEmpresa
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export default AppProvider;