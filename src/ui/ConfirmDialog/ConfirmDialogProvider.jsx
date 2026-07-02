import { useState } from "react";

import ConfirmDialogContext from "./ConfirmDialogContext";
import ConfirmDialog from "./ConfirmDialog";

function ConfirmDialogProvider({ children }) {
  const [dialog, setDialog] = useState({
    isOpen: false,
    title: "",
    message: "",
    resolve: null,
  });

  const confirmar = ({ title, message }) => {
    return new Promise((resolve) => {
      setDialog({
        isOpen: true,
        title,
        message,
        resolve,
      });
    });
  };

  const cerrar = (resultado) => {
    if (dialog.resolve) {
      dialog.resolve(resultado);
    }

    setDialog({
      isOpen: false,
      title: "",
      message: "",
      resolve: null,
    });
  };

  return (
    <ConfirmDialogContext.Provider
      value={confirmar}
    >
      {children}

      <ConfirmDialog
        isOpen={dialog.isOpen}
        title={dialog.title}
        message={dialog.message}
        onCancel={() => cerrar(false)}
        onConfirm={() => cerrar(true)}
      />
    </ConfirmDialogContext.Provider>
  );
}

export default ConfirmDialogProvider;