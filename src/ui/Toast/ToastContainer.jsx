import Toast from "./Toast";

import styles from "./Toast.module.css";

function ToastContainer({ toasts }) {
  return (
    <div className={styles.container}>
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          toast={toast}
        />
      ))}
    </div>
  );
}

export default ToastContainer;