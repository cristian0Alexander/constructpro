import TablaHeader from "./TablaHeader";
import TablaRow from "./TablaRow";

import useSort from "../../hooks/useSort";

import styles from "./TablaPresupuestos.module.css";

function TablaPresupuestos({
  presupuestos,
  onAbrir,
  onDuplicar,
  onEliminar,
}) {
  const {
    datosOrdenados,
    ordenar,
    sortBy,
    direction,
  } = useSort(presupuestos);

  return (
    <div className={styles.container}>
      <table className={styles.table}>
        <TablaHeader
          ordenar={ordenar}
          sortBy={sortBy}
          direction={direction}
        />

        <tbody>
          {datosOrdenados.map(
            (presupuesto) => (
              <TablaRow
                key={presupuesto.id}
                presupuesto={presupuesto}
                onAbrir={onAbrir}
                onDuplicar={onDuplicar}
                onEliminar={onEliminar}
              />
            )
          )}
        </tbody>
      </table>
    </div>
  );
}

export default TablaPresupuestos;