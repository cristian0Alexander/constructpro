import styles from "./Form.module.css";

function FormActions({
  children,
}) {
  return (
    <div className={styles.actions}>
      {children}
    </div>
  );
}

export default FormActions;