import styles from "./EstadoBadge.module.css";

function EstadoBadge({ estado }) {
  const clase = {
    Borrador: styles.borrador,
    Aprobado: styles.aprobado,
    Finalizado: styles.finalizado,
    Cancelado: styles.cancelado,
  };

  return (
    <span
      className={`${styles.badge} ${clase[estado] || ""}`}
    >
      {estado}
    </span>
  );
}

export default EstadoBadge;