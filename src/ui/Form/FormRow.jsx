import styles from "./Form.module.css";

function FormRow({
  children,
  full = false,
}) {
  return (
    <div
      className={
        full
          ? styles.full
          : styles.row
      }
    >
      {children}
    </div>
  );
}

export default FormRow;