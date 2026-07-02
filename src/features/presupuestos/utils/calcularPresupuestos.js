export function calcularPresupuesto(presupuesto) {

  let subtotalMateriales = 0;
  let subtotalManoObra = 0;
  let subtotalEquipos = 0;

  const partidas = presupuesto.partidas.map((partida) => {

    const totalMateriales =
      partida.materiales.reduce(
        (t, m) => t + (m.cantidad * m.precio),
        0
      );

    const totalManoObra =
      partida.manoObra.reduce(
        (t, m) => t + (m.cantidad * m.precio),
        0
      );

    const totalEquipos =
      partida.equipos.reduce(
        (t, e) => t + (e.cantidad * e.precio),
        0
      );

    const subtotal =
      totalMateriales +
      totalManoObra +
      totalEquipos;

    subtotalMateriales += totalMateriales;
    subtotalManoObra += totalManoObra;
    subtotalEquipos += totalEquipos;

    return {

      ...partida,

      totalMateriales,

      totalManoObra,

      totalEquipos,

      subtotal,

    };

  });

  const subtotal =
    subtotalMateriales +
    subtotalManoObra +
    subtotalEquipos;

  const iva = subtotal * 0.13;

  const total = subtotal + iva;

  return {

    ...presupuesto,

    partidas,

    subtotalMateriales,

    subtotalManoObra,

    subtotalEquipos,

    subtotal,

    iva,

    total,

  };

}