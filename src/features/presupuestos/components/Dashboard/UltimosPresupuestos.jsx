import styles from "./UltimosPresupuestos.module.css";

function UltimosPresupuestos({
  presupuestos,
}) {
  const ultimos = [...presupuestos]
    .sort(
      (a, b) =>
        new Date(b.updatedAt) -
        new Date(a.updatedAt)
    )
    .slice(0, 5);

  const tiempoRelativo = (fecha) => {
    const ahora = new Date();
    const fechaObj = new Date(fecha);

    const diferencia =
      Math.floor(
        (ahora - fechaObj) / 1000
      );

    if (diferencia < 60)
      return "Hace unos segundos";

    if (diferencia < 3600)
      return `Hace ${Math.floor(
        diferencia / 60
      )} min`;

    if (diferencia < 86400)
      return `Hace ${Math.floor(
        diferencia / 3600
      )} h`;

    return `Hace ${Math.floor(
      diferencia / 86400
    )} días`;
  };

  return (
    <div>
      <h2 className={styles.title}>
        Actividad Reciente
      </h2>

      {ultimos.length === 0 ? (
        <p className={styles.empty}>
          No hay presupuestos.
        </p>
      ) : (
        <div className={styles.list}>
          {ultimos.map((presupuesto) => (
            <div
              key={presupuesto.id}
              className={styles.item}
            >
              <div>
                <h3>
                  {presupuesto.proyecto ||
                    "Sin nombre"}
                </h3>

                <p>
                  {presupuesto.ubicacion ||
                    "Sin ubicación"}
                </p>
              </div>

              <div className={styles.right}>
                <span
                  className={
                    styles.estado
                  }
                >
                  {presupuesto.estado}
                </span>

                <small>
                  {tiempoRelativo(
                    presupuesto.updatedAt
                  )}
                </small>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default UltimosPresupuestos;