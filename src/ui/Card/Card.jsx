import styles from "./Card.module.css";

function Card({
  children,
  title,
  subtitle,
  actions,
  padding = "md",
}) {
  return (
    <section
      className={`${styles.card} ${styles[padding]}`}
    >
      {(title || actions) && (
        <header className={styles.header}>

          <div>

            {title && (
              <h3>{title}</h3>
            )}

            {subtitle && (
              <p>{subtitle}</p>
            )}

          </div>

          {actions && (
            <div className={styles.actions}>
              {actions}
            </div>
          )}

        </header>
      )}

      <div className={styles.body}>
        {children}
      </div>

    </section>
  );
}

export default Card;