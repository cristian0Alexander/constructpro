const STORAGE_KEY = "construct_mano_obra";

export function obtenerManoObra() {
  const data = localStorage.getItem(STORAGE_KEY);

  return data ? JSON.parse(data) : [];
}

export function agregarTrabajador(trabajador) {
  const trabajadores = obtenerManoObra();

  trabajadores.push(trabajador);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(trabajadores)
  );

  return trabajadores;
}

export function eliminarTrabajador(id) {
  const trabajadores = obtenerManoObra().filter(
    (t) => t.id !== id
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(trabajadores)
  );

  return trabajadores;
}

export function actualizarTrabajador(trabajador) {
  const trabajadores = obtenerManoObra().map((t) =>
    t.id === trabajador.id
      ? trabajador
      : t
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(trabajadores)
  );

  return trabajadores;
}