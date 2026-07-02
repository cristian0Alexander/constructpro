import Button from "../../../../ui/Button/Button";

import styles from "./PresupuestoToolbar.module.css";

function PresupuestoToolbar({
  busqueda,
  onBuscar,
  onNuevo,
}) {
  return (
    <div className={styles.toolbar}>
      <input
        type="text"
        className={styles.search}
        placeholder="🔍 Buscar presupuesto..."
        value={busqueda}
        onChange={(e) =>
          onBuscar(e.target.value)
        }
      />

      <Button onClick={onNuevo}>
        + Nuevo Presupuesto
      </Button>
    </div>
  );
}

export default PresupuestoToolbar;