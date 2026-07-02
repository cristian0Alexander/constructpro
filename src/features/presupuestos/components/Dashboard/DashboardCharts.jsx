import EvolucionLineChart from "./EvolucionLineChart";
import EstadoPieChart from "./EstadoPieChart";
import UltimosPresupuestos from "./UltimosPresupuestos";

import styles from "./DashboardCharts.module.css";

function DashboardCharts({ presupuestos }) {
  return (
    <div className={styles.container}>
      <div className={styles.row}>
        <div className={styles.chart}>
          <EvolucionLineChart
            presupuestos={presupuestos}
          />
        </div>

        <div className={styles.chart}>
          <EstadoPieChart
            presupuestos={presupuestos}
          />
        </div>
      </div>

      <div className={styles.activity}>
        <UltimosPresupuestos
          presupuestos={presupuestos}
        />
      </div>
    </div>
  );
}

export default DashboardCharts;