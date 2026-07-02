import { useState } from "react";

import MainLayout from "../layout/MainLayout/MainLayout";

import Button from "../ui/Button/Button";
import PageHeader from "../ui/PageHeader/PageHeader";
import SearchBar from "../ui/SearchBar/SearchBar";
import Table from "../ui/Table/Table";
import EmptyState from "../ui/EmptyState/EmptyState";
import Modal from "../ui/Modal/Modal";
import ClienteForm from "../features/clientes/components/ClienteForm";

import useClientes from "../features/clientes/hooks/useClientes";

function Clientes() {
  const [buscar, setBuscar] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
const {
  clientes,
  agregarCliente,
} = useClientes();
  const clientesFiltrados = clientes.filter((cliente) =>
    cliente.nombre.toLowerCase().includes(buscar.toLowerCase())
  );

  const columns = [
    { key: "nombre", title: "Nombre" },
    { key: "telefono", title: "Teléfono" },
    { key: "correo", title: "Correo" },
    { key: "direccion", title: "Dirección" },
  ];

  return (
    <MainLayout>
      <div className="page">
        <PageHeader
          title="Clientes"
          subtitle="Administra tus clientes."
          actions={
            <Button onClick={() => setModalOpen(true)}>
              + Nuevo Cliente
            </Button>
          }
        />

        <SearchBar
          value={buscar}
          onChange={(e) => setBuscar(e.target.value)}
          placeholder="Buscar cliente..."
        />

        {clientes.length === 0 ? (
          <EmptyState
            title="No hay clientes"
            message="Presiona 'Nuevo Cliente' para registrar el primero."
          />
        ) : (
          <Table columns={columns} data={clientesFiltrados} />
        )}
      </div>

      <Modal
  open={modalOpen}
  title="Nuevo Cliente"
  onClose={() => setModalOpen(false)}
>
  <ClienteForm
    onGuardar={(cliente) => {
      crear(cliente);
      setModalOpen(false);
    }}
    onCancelar={() => setModalOpen(false)}
  />
</Modal>
    </MainLayout>
  );
}

export default Clientes;