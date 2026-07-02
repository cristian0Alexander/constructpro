import { useEffect, useState } from "react";

import ConfiguracionContext from "./ConfiguracionContext";

import {
  obtenerConfiguracion,
  guardarConfiguracion,
} from "../services/configuracionStorage";

function ConfiguracionProvider({ children }) {
  const [configuracion, setConfiguracion] =
    useState(obtenerConfiguracion());

  useEffect(() => {
    guardarConfiguracion(configuracion);
  }, [configuracion]);

  const actualizarCampo = (e) => {
    const { name, value, type } = e.target;

    setConfiguracion((prev) => ({
      ...prev,
      [name]:
        type === "number"
          ? Number(value)
          : value,
    }));
  };

  const value = {
    configuracion,
    actualizarCampo,
    setConfiguracion,
  };

  return (
    <ConfiguracionContext.Provider value={value}>
      {children}
    </ConfiguracionContext.Provider>
  );
}

export default ConfiguracionProvider;