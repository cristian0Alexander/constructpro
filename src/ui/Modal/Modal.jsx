import styles from "./Modal.module.css";

function Modal({
  open,
  isOpen,
  title,
  children,
  onClose,
}) {
  const visible = open ?? isOpen;

  if (!visible) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <h2>{title}</h2>

          <button
            onClick={onClose}
            className={styles.close}
          >
            ✕
          </button>
        </div>

        <div className={styles.body}>
          {children}
        </div>
      </div>
    </div>
  );
}

export default Modal;

