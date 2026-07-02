import styles from "./ResumenPresupuestos.module.css";

function ResumenPresupuestos({
  presupuestos,
}) {
  const total = presupuestos.length;

  const borradores = presupuestos.filter(
    (p) => p.estado === "Borrador"
  ).length;

  const aprobados = presupuestos.filter(
    (p) => p.estado === "Aprobado"
  ).length;

  const finalizados = presupuestos.filter(
    (p) => p.estado === "Finalizado"
  ).length;

  return (
    <div className={styles.grid}>
      <div className={styles.card}>
        <h3>{total}</h3>
        <p>Presupuestos</p>
      </div>

      <div className={styles.card}>
        <h3>{borradores}</h3>
        <p>Borradores</p>
      </div>

      <div className={styles.card}>
        <h3>{aprobados}</h3>
        <p>Aprobados</p>
      </div>

      <div className={styles.card}>
        <h3>{finalizados}</h3>
        <p>Finalizados</p>
      </div>
    </div>
  );
}

export default ResumenPresupuestos;