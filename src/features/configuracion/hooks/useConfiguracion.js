import { useContext } from "react";

import ConfiguracionContext from "../context/ConfiguracionContext";

function useConfiguracion() {
  return useContext(
    ConfiguracionContext
  );
}

export default useConfiguracion;
