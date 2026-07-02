import { calcularTotalPresupuesto } from "../../utils/calculos";

import styles from "./ResumenFinancieroLista.module.css";

function ResumenFinancieroLista({
  presupuestos,
}) {
  const totalGeneral = presupuestos.reduce(
    (acumulado, presupuesto) => {
      return (
        acumulado +
        calcularTotalPresupuesto(
          presupuesto.partidas
        ).total
      );
    },
    0
  );

  const promedio =
    presupuestos.length === 0
      ? 0
      : totalGeneral / presupuestos.length;

  const mayor = Math.max(
    ...presupuestos.map(
      (p) =>
        calcularTotalPresupuesto(
          p.partidas
        ).total
    ),
    0
  );

  return (
    <div className={styles.grid}>
      <div className={styles.card}>
        <small>Valor Total</small>

        <h2>
          ${totalGeneral.toFixed(2)}
        </h2>
      </div>

      <div className={styles.card}>
        <small>Promedio</small>

        <h2>
          ${promedio.toFixed(2)}
        </h2>
      </div>

      <div className={styles.card}>
        <small>Mayor Presupuesto</small>

        <h2>
          ${mayor.toFixed(2)}
        </h2>
      </div>
    </div>
  );
}

export default ResumenFinancieroLista;