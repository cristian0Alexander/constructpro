import styles from "./ResponsiveGrid.module.css";

function ResponsiveGrid({
  children,
  minWidth = "320px",
}) {
  return (
    <div
      className={styles.grid}
      style={{
        gridTemplateColumns: `repeat(auto-fit,minmax(${minWidth},1fr))`,
      }}
    >
      {children}
    </div>
  );
}

export default ResponsiveGrid;