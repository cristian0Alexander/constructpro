import Button from "../../../../ui/Button/Button";
import { calcularTotalPresupuesto } from "../../utils/calculos";

import styles from "./PresupuestoCard.module.css";

function PresupuestoCard({
  presupuesto,
  onAbrir,
  onDuplicar,
  onEliminar,
}) {
  const { total } = calcularTotalPresupuesto(
    presupuesto.partidas
  );

  const fecha = new Date(
    presupuesto.fecha
  ).toLocaleDateString("es-SV", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div>
          <h2>
            {presupuesto.proyecto ||
              "Nuevo Proyecto"}
          </h2>

          <p className={styles.location}>
            📍{" "}
            {presupuesto.ubicacion ||
              "Sin ubicación"}
          </p>
        </div>

        <span className={styles.estado}>
          {presupuesto.estado}
        </span>
      </div>

      <div className={styles.info}>
        <div>
          <strong>Fecha</strong>

          <span>{fecha}</span>
        </div>

        <div>
          <strong>Partidas</strong>

          <span>
            {presupuesto.partidas.length}
          </span>
        </div>
      </div>

      <div className={styles.total}>
        <small>Total del presupuesto</small>

        <h1>${total.toFixed(2)}</h1>
      </div>

      <div className={styles.actions}>
        <Button
          onClick={() =>
            onAbrir(presupuesto.id)
          }
        >
          Abrir
        </Button>

        <Button
          variant="secondary"
          onClick={() =>
            onDuplicar(presupuesto.id)
          }
        >
          Duplicar
        </Button>

        <Button
          variant="danger"
          onClick={() =>
            onEliminar(presupuesto.id)
          }
        >
          Eliminar
        </Button>
      </div>
    </div>
  );
}

export default PresupuestoCard;