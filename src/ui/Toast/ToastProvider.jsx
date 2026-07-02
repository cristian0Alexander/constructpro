import { useState } from "react";

import ToastContext from "./ToastContext";
import ToastContainer from "./ToastContainer";

function ToastProvider({ children }) {
  console.log("✅ ToastProvider montado");

  const [toasts, setToasts] = useState([]);

  const mostrarToast = (
    mensaje,
    tipo = "success"
  ) => {
    const id = crypto.randomUUID();

    setToasts((prev) => [
      ...prev,
      {
        id,
        mensaje,
        tipo,
      },
    ]);

    setTimeout(() => {
      setToasts((prev) =>
        prev.filter(
          (toast) => toast.id !== id
        )
      );
    }, 3000);
  };

  return (
    <ToastContext.Provider
      value={{ mostrarToast }}
    >
      {children}

      <ToastContainer toasts={toasts} />
    </ToastContext.Provider>
  );
}

export default ToastProvider;