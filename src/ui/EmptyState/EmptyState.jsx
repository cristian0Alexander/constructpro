import { FaUsers } from "react-icons/fa";
import styles from "./EmptyState.module.css";

function EmptyState({
  title,
  message,
}) {
  return (
    <div className={styles.empty}>
      <FaUsers className={styles.icon} />

      <h3>{title}</h3>

      <p>{message}</p>
    </div>
  );
}

export default EmptyState;