import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

import "./index.css";
import "./styles/theme.css";
import "./App.css";


import ToastProvider from "./ui/Toast/ToastProvider";
import ConfirmDialogProvider from "./ui/ConfirmDialog/ConfirmDialogProvider";

import AppProvider from "./context/AppProvider";
import ClienteProvider from "./features/clientes/context/ClienteProvider";
import PresupuestoProvider from "./features/presupuestos/context/PresupuestoProvider";
ReactDOM.createRoot(
  document.getElementById("root")
).render(
 <React.StrictMode>
  <ToastProvider>
    <ConfirmDialogProvider>
      <AppProvider>
        <ClienteProvider>
          <PresupuestoProvider>
            <App />
          </PresupuestoProvider>
        </ClienteProvider>
      </AppProvider>
    </ConfirmDialogProvider>
  </ToastProvider>
</React.StrictMode>
);