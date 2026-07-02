import { useState } from "react";

import MainLayout from "../layout/MainLayout/MainLayout";

import Button from "../ui/Button/Button";
import PageHeader from "../ui/PageHeader/PageHeader";
import SearchBar from "../ui/SearchBar/SearchBar";
import EmptyState from "../ui/EmptyState/EmptyState";
import Modal from "../ui/Modal/Modal";

import ClienteForm from "../features/clientes/components/ClienteForm";
import ClienteTable from "../features/clientes/components/ClienteTable";

import useClientes from "../features/clientes/hooks/useClientes";

function Clientes() {
  const [buscar, setBuscar] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [clienteEditar, setClienteEditar] = useState(null);

  const {
    clientes,
    agregarCliente,
    editarCliente,
    borrarCliente,
  } = useClientes();

  const clientesFiltrados = clientes.filter((cliente) =>
    cliente.nombre
      .toLowerCase()
      .includes(buscar.toLowerCase())
  );

  const abrirNuevoCliente = () => {
    setClienteEditar(null);
    setModalOpen(true);
  };

  const abrirEditarCliente = (cliente) => {
    setClienteEditar(cliente);
    setModalOpen(true);
  };

  const eliminarCliente = (id) => {
    const confirmar = window.confirm(
      "¿Desea eliminar este cliente?"
    );

    if (!confirmar) return;

    borrarCliente(id);
  };

  const guardarCliente = (cliente) => {
    if (clienteEditar) {
      editarCliente({
        ...clienteEditar,
        ...cliente,
      });
    } else {
      agregarCliente(cliente);
    }

    setModalOpen(false);
    setClienteEditar(null);
  };

  return (
    <MainLayout>
      <div className="page">
        <PageHeader
          title="Clientes"
          subtitle="Administra tus clientes."
          actions={
            <Button onClick={abrirNuevoCliente}>
              + Nuevo Cliente
            </Button>
          }
        />

        <SearchBar
          value={buscar}
          onChange={(e) =>
            setBuscar(e.target.value)
          }
          placeholder="Buscar cliente..."
        />

        {clientes.length === 0 ? (
          <EmptyState
            title="No hay clientes"
            message="Presiona 'Nuevo Cliente' para registrar el primero."
          />
        ) : (
          <ClienteTable
            clientes={clientesFiltrados}
            onEditar={abrirEditarCliente}
            onEliminar={eliminarCliente}
          />
        )}
      </div>

      <Modal
        open={modalOpen}
        title={
          clienteEditar
            ? "Editar Cliente"
            : "Nuevo Cliente"
        }
        onClose={() => {
          setModalOpen(false);
          setClienteEditar(null);
        }}
      >
        <ClienteForm
          cliente={clienteEditar}
          onGuardar={guardarCliente}
          onCancelar={() => {
            setModalOpen(false);
            setClienteEditar(null);
          }}
        />
      </Modal>
    </MainLayout>
  );
}

export default Clientes;