import usePresupuesto from "../../hooks/usePresupuesto";

import {
  calcularTotalPresupuesto,
} from "../../utils/calculos";

import styles from "./Resumen.module.css";

function Resumen() {

  const { presupuesto } = usePresupuesto();

  const totales = calcularTotalPresupuesto(
    presupuesto.partidas
  );

  return (
    <div className={styles.card}>

      <h2>Resumen</h2>

      <div className={styles.row}>
        <span>Subtotal</span>
        <strong>
          ${totales.subtotal.toFixed(2)}
        </strong>
      </div>

      <div className={styles.row}>
        <span>IVA (13%)</span>
        <strong>
          ${totales.iva.toFixed(2)}
        </strong>
      </div>

      <hr />

      <div className={styles.total}>
        <span>Total</span>

        <strong>
          ${totales.total.toFixed(2)}
        </strong>
      </div>

    </div>
  );
}

export default Resumen;