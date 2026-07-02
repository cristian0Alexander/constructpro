import styles from "./Layout.module.css";

function Row({
  children,
  gap = "md",
  align = "stretch",
  justify = "flex-start",
}) {
  return (
    <div
      className={`${styles.row} ${styles[gap]}`}
      style={{
        alignItems: align,
        justifyContent: justify,
      }}
    >
      {children}
    </div>
  );
}

export default Row;