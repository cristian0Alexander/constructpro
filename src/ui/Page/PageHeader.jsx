import styles from "./Page.module.css";

function PageHeader({
  title,
  subtitle,
  actions,
}) {
  return (
    <div className={styles.header}>

      <div>

        <h1>{title}</h1>

        {subtitle && (
          <p>{subtitle}</p>
        )}

      </div>

      {actions && (
        <div className={styles.actions}>
          {actions}
        </div>
      )}

    </div>
  );
}

export default PageHeader;