const STORAGE_KEY = "construct_configuracion";

import { configuracionInicial } from "../types/configuracionModel";

export function obtenerConfiguracion() {
  const data = localStorage.getItem(STORAGE_KEY);

  if (!data) {
    guardarConfiguracion(configuracionInicial);
    return configuracionInicial;
  }

  return JSON.parse(data);
}

export function guardarConfiguracion(configuracion) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(configuracion)
  );
}