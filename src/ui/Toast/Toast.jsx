import {
  FaCheckCircle,
  FaExclamationCircle,
  FaInfoCircle,
} from "react-icons/fa";

import styles from "./Toast.module.css";

function Toast({ toast }) {
  const iconos = {
    success: <FaCheckCircle />,
    error: <FaExclamationCircle />,
    info: <FaInfoCircle />,
  };

  return (
    <div
      className={`${styles.toast} ${
        styles[toast.tipo]
      }`}
    >
      <span className={styles.icon}>
        {iconos[toast.tipo]}
      </span>

      <span>{toast.mensaje}</span>
    </div>
  );
}

export default Toast;