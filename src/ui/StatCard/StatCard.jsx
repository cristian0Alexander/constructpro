import styles from "./StatCard.module.css";

function StatCard({
  title,
  value,
  icon,
  color = "blue",
}) {
  return (
    <div className={`${styles.card} ${styles[color]}`}>

      <div className={styles.header}>

        <div>

          <span className={styles.title}>
            {title}
          </span>

          <h2>{value}</h2>

        </div>

        <div className={styles.icon}>
          {icon}
        </div>

      </div>

    </div>
  );
}

export default StatCard;