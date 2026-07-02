import styles from "./Form.module.css";

function FormSection({
  title,
  children,
}) {
  return (
    <section className={styles.section}>

      <h3>{title}</h3>

      {children}

    </section>
  );
}

export default FormSection;