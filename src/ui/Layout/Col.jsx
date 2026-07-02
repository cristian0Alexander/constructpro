import styles from "./Layout.module.css";

function Col({
  children,
  xs = 12,
  sm,
  md,
  lg,
  xl,
}) {
  return (
    <div
      className={`
        ${styles.col}
        ${styles[`xs${xs}`]}
        ${sm ? styles[`sm${sm}`] : ""}
        ${md ? styles[`md${md}`] : ""}
        ${lg ? styles[`lg${lg}`] : ""}
        ${xl ? styles[`xl${xl}`] : ""}
      `}
    >
      {children}
    </div>
  );
}

export default Col;