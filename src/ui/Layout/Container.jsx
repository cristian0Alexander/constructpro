import styles from "./Container.module.css";

function Container({
  children,
 size = "xl",
}) {
  return (
    <div
      className={`${styles.container} ${styles[size]}`}
    >
      {children}
    </div>
  );
}

export default Container;