import styles from "./Grid.module.css";

function Grid({
  children,
  columns = 2,
}) {
  return (
    <div
      className={`${styles.grid} ${styles["c" + columns]}`}
    >
      {children}
    </div>
  );
}

export default Grid;