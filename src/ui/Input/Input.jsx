import styles from "./Input.module.css";

function Input({
  label,
  error,
  required = false,
  ...props
}) {
  return (
    <div className={styles.group}>

      {label && (
        <label className={styles.label}>
          {label}
          {required && (
            <span className={styles.required}> *</span>
          )}
        </label>
      )}

      <input
        className={`${styles.input} ${
          error ? styles.error : ""
        }`}
        {...props}
      />

      {error && (
        <span className={styles.message}>
          {error}
        </span>
      )}

    </div>
  );
}

export default Input;