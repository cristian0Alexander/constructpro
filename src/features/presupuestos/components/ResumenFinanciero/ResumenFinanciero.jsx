import usePresupuesto from "../../hooks/usePresupuesto";

import {
  calcularTotalPresupuesto,
} from "../../utils/calculos";

import styles from "./ResumenFinanciero.module.css";

function ResumenFinanciero() {
  const { presupuesto } = usePresupuesto();

  const resumen =
    calcularTotalPresupuesto(
      presupuesto.partidas,
      presupuesto.administracion,
      presupuesto.imprevistos,
      presupuesto.utilidad,
      presupuesto.iva
    );

  const dinero = (valor) =>
    `$${Number(valor).toLocaleString("es-SV", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  return (
    <div className={styles.card}>

      <div className={styles.header}>

        <h2>Resumen Financiero</h2>

        <span className={styles.badge}>
          Actualizado
        </span>

      </div>

      <div className={styles.body}>

        <div className={styles.row}>
          <span>Costo Directo</span>
          <strong>
            {dinero(resumen.costoDirecto)}
          </strong>
        </div>

        <div className={styles.row}>
          <span>
            Administración ({presupuesto.administracion}%)
          </span>

          <strong>
            {dinero(resumen.administracionMonto)}
          </strong>
        </div>

        <div className={styles.row}>
          <span>
            Imprevistos ({presupuesto.imprevistos}%)
          </span>

          <strong>
            {dinero(resumen.imprevistosMonto)}
          </strong>
        </div>

        <div className={styles.row}>
          <span>
            Utilidad ({presupuesto.utilidad}%)
          </span>

          <strong>
            {dinero(resumen.utilidadMonto)}
          </strong>
        </div>

        <div className={styles.separator}></div>

        <div className={styles.row}>
          <span>Subtotal AIU</span>

          <strong>
            {dinero(resumen.subtotalAIU)}
          </strong>
        </div>

        <div className={styles.row}>
          <span>
            IVA ({presupuesto.iva}%)
          </span>

          <strong>
            {dinero(resumen.ivaMonto)}
          </strong>
        </div>

      </div>

      <div className={styles.total}>

        <span>TOTAL</span>

        <h1>{dinero(resumen.total)}</h1>

      </div>

    </div>
  );
}

export default ResumenFinanciero;