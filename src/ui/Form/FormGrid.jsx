import styles from "./Form.module.css";

function FormGrid({ children }) {
  return (
    <div className={styles.grid}>
      {children}
    </div>
  );
}

export default FormGrid;