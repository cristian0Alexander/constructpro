// ========================================
// MATERIALES
// ========================================
export function calcularSubtotalMateriales(materiales = []) {
  return materiales.reduce(
    (total, material) =>
      total + material.cantidad * material.precio,
    0
  );
}

// ========================================
// MANO DE OBRA
// ========================================
export function calcularSubtotalManoObra(manoObra = []) {
  return manoObra.reduce(
    (total, trabajador) =>
      total + trabajador.cantidad * trabajador.precio,
    0
  );
}

// ========================================
// EQUIPOS
// ========================================
export function calcularSubtotalEquipos(equipos = []) {
  return equipos.reduce(
    (total, equipo) =>
      total + equipo.cantidad * equipo.precio,
    0
  );
}

// ========================================
// TOTAL DE UNA PARTIDA
// ========================================
export function calcularTotalPartida(partida) {
  return (
    calcularSubtotalMateriales(partida.materiales) +
    calcularSubtotalManoObra(partida.manoObra) +
    calcularSubtotalEquipos(partida.equipos)
  );
}

// ========================================
// COSTO DIRECTO DEL PRESUPUESTO
// ========================================
export function calcularSubtotalPresupuesto(partidas = []) {
  return partidas.reduce(
    (total, partida) =>
      total + calcularTotalPartida(partida),
    0
  );
}

// ========================================
// AIU + IVA + TOTAL GENERAL
// ========================================
export function calcularTotalPresupuesto(
  partidas = [],
  administracion = 12,
  imprevistos = 3,
  utilidad = 8,
  iva = 13
) {
  const costoDirecto =
    calcularSubtotalPresupuesto(partidas);

  const administracionMonto =
    costoDirecto * (administracion / 100);

  const imprevistosMonto =
    costoDirecto * (imprevistos / 100);

  const utilidadMonto =
    costoDirecto * (utilidad / 100);

  const subtotalAIU =
    costoDirecto +
    administracionMonto +
    imprevistosMonto +
    utilidadMonto;

  const ivaMonto =
    subtotalAIU * (iva / 100);

  const total =
    subtotalAIU + ivaMonto;

  return {
    costoDirecto,
    administracionMonto,
    imprevistosMonto,
    utilidadMonto,
    subtotalAIU,
    ivaMonto,
    total,
  };
}