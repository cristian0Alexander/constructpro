const STORAGE_KEY = "construct_presupuestos";
const STORAGE_ACTIVO = "construct_presupuesto_activo";

// ===========================
// Obtener todos los presupuestos
// ===========================
export function obtenerPresupuestos() {
  const data = localStorage.getItem(STORAGE_KEY);

  return data ? JSON.parse(data) : [];
}

// ===========================
// Guardar todos los presupuestos
// ===========================
export function guardarPresupuestos(lista) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(lista)
  );
}

// ===========================
// Agregar un presupuesto
// ===========================
export function agregarPresupuesto(presupuesto) {
  const lista = obtenerPresupuestos();

  lista.push(presupuesto);

  guardarPresupuestos(lista);
}

// ===========================
// Actualizar un presupuesto
// ===========================
export function actualizarPresupuesto(presupuestoActualizado) {
  const lista = obtenerPresupuestos().map((p) =>
    p.id === presupuestoActualizado.id
      ? presupuestoActualizado
      : p
  );

  guardarPresupuestos(lista);
}

// ===========================
// Eliminar un presupuesto
// ===========================
export function eliminarPresupuesto(id) {
  const lista = obtenerPresupuestos().filter(
    (presupuesto) => presupuesto.id !== id
  );

  guardarPresupuestos(lista);

  const activo = obtenerPresupuestoActivo();

  if (activo === id) {
    localStorage.removeItem("construct_presupuesto_activo");
  }
}
// ===========================
// Obtener presupuesto activo
// ===========================
export function obtenerPresupuestoActivo() {
  return localStorage.getItem(STORAGE_ACTIVO);
}

// ===========================
// Cambiar presupuesto activo
// ===========================
export function guardarPresupuestoActivo(id) {
  localStorage.setItem(
    STORAGE_ACTIVO,
    id
  );
}

// ===========================
// Obtener un presupuesto por ID
// ===========================
export function obtenerPresupuestoPorId(id) {
  return obtenerPresupuestos().find(
    (p) => p.id === id
  );
}
export function duplicarPresupuesto(id) {
  const presupuestos = obtenerPresupuestos();

  const original = presupuestos.find(
    (p) => p.id === id
  );

  if (!original) return;

  const copia = {
    ...structuredClone(original),

    id: crypto.randomUUID(),

    proyecto: `${original.proyecto} (Copia)`,

    estado: "Borrador",

    createdAt: new Date().toISOString(),

    updatedAt: new Date().toISOString(),
  };

  presupuestos.push(copia);

  guardarPresupuestos(presupuestos);

  return copia;
}
