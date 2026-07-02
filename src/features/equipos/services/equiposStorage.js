const STORAGE_KEY = "construct_equipos";

export function obtenerEquipos() {
  const data = localStorage.getItem(STORAGE_KEY);

  return data ? JSON.parse(data) : [];
}

export function guardarEquipos(lista) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(lista)
  );
}

export function agregarEquipo(equipo) {
  const lista = obtenerEquipos();

  lista.push(equipo);

  guardarEquipos(lista);

  return lista;
}

export function eliminarEquipo(id) {
  const lista = obtenerEquipos().filter(
    (equipo) => equipo.id !== id
  );

  guardarEquipos(lista);

  return lista;
}

export function actualizarEquipo(equipoActualizado) {
  const lista = obtenerEquipos().map((equipo) =>
    equipo.id === equipoActualizado.id
      ? equipoActualizado
      : equipo
  );

  guardarEquipos(lista);

  return lista;
}