const STORAGE_KEY = "construct_materiales";

export function obtenerMateriales() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

function guardar(materiales) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(materiales));
}

export function agregarMaterial(material) {
  const materiales = obtenerMateriales();

  materiales.push({
    id: crypto.randomUUID(),
    ...material,
  });

  guardar(materiales);

  return materiales;
}

export function eliminarMaterial(id) {
  const materiales = obtenerMateriales().filter(
    material => material.id !== id
  );

  guardar(materiales);

  return materiales;
}

export function actualizarMaterial(materialActualizado) {
  const materiales = obtenerMateriales().map(material =>
    material.id === materialActualizado.id
      ? materialActualizado
      : material
  );

  guardar(materiales);

  return materiales;
}