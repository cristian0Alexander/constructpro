import { useEffect, useState } from "react";

import ClienteContext from "./ClienteContext";

import { crearCliente } from "../types/clienteModel";

import {
  obtenerClientes,
  agregarCliente as guardarClienteStorage,
  actualizarCliente,
  eliminarCliente,
} from "../services/clientesStorage";

function ClienteProvider({ children }) {
  const [clientes, setClientes] = useState(
    obtenerClientes()
  );

  useEffect(() => {
    // Si no hay clientes de ejemplo,
    // simplemente mantenemos la lista.
  }, []);

  const agregarCliente = (datos) => {
    const nuevoCliente = {
      ...crearCliente(),
      ...datos,
    };

    guardarClienteStorage(nuevoCliente);

    setClientes((prev) => [
      ...prev,
      nuevoCliente,
    ]);
  };

  const editarCliente = (cliente) => {
    actualizarCliente(cliente);

    setClientes((prev) =>
      prev.map((c) =>
        c.id === cliente.id ? cliente : c
      )
    );
  };

  const borrarCliente = (id) => {
    eliminarCliente(id);

    setClientes((prev) =>
      prev.filter((c) => c.id !== id)
    );
  };

  const value = {
    clientes,

    agregarCliente,

    editarCliente,

    borrarCliente,
  };
console.log("Provider value:", value);
  return (
    <ClienteContext.Provider value={value}>
      {children}
    </ClienteContext.Provider>
  );
}

export default ClienteProvider;