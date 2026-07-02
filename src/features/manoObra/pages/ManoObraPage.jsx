import { useState } from "react";

import Button from "../../../ui/Button/Button";
import Modal from "../../../ui/Modal/Modal";
import PageHeader from "../../../ui/PageHeader/PageHeader";
import SearchBar from "../../../ui/SearchBar/SearchBar";
import Table from "../../../ui/Table/Table";
import EmptyState from "../../../ui/EmptyState/EmptyState";

import useManoObra from "../hooks/useManoObra";
import TrabajadorForm from "../components/TrabajadorForm";

function ManoObraPage() {
  const [buscar, setBuscar] = useState("");
  const [mostrarModal, setMostrarModal] = useState(false);
  const [trabajadorEditar, setTrabajadorEditar] = useState(null);

  const {
    trabajadores,
    crear,
    editar,
    eliminar,
  } = useManoObra();

  const trabajadoresFiltrados = trabajadores.filter((t) =>
    t.nombre.toLowerCase().includes(buscar.toLowerCase())
  );

  const columns = [
    {
      key: "nombre",
      title: "Cargo",
    },
    {
      key: "unidad",
      title: "Unidad",
    },
    {
      key: "precio",
      title: "Precio",
    },
  ];

  return (
    <>
      <PageHeader
        title="Mano de Obra"
        subtitle="Administra el catálogo de trabajadores."
        actions={
          <Button
            onClick={() => {
              setTrabajadorEditar(null);
              setMostrarModal(true);
            }}
          >
            + Nuevo Trabajador
          </Button>
        }
      />

      <SearchBar
        value={buscar}
        onChange={(e) => setBuscar(e.target.value)}
        placeholder="Buscar trabajador..."
      />

      {trabajadores.length === 0 ? (
        <EmptyState
          title="No hay trabajadores"
          message="Agrega el primer trabajador."
        />
      ) : (
        <Table
          columns={columns}
          data={trabajadoresFiltrados}
          renderActions={(trabajador) => (
            <>
              <Button
                variant="secondary"
                onClick={() => {
                  setTrabajadorEditar(trabajador);
                  setMostrarModal(true);
                }}
              >
                Editar
              </Button>

              <Button
                variant="danger"
                onClick={() => {
                  if (
                    window.confirm(
                      "¿Eliminar este trabajador?"
                    )
                  ) {
                    eliminar(trabajador.id);
                  }
                }}
              >
                Eliminar
              </Button>
            </>
          )}
        />
      )}

      <Modal
        open={mostrarModal}
        onClose={() => {
          setTrabajadorEditar(null);
          setMostrarModal(false);
        }}
        title={
          trabajadorEditar
            ? "Editar Trabajador"
            : "Nuevo Trabajador"
        }
      >
        <TrabajadorForm
          trabajadorInicial={trabajadorEditar}
          onGuardar={(trabajador) => {
            if (trabajadorEditar) {
              editar(trabajador);
            } else {
              crear(trabajador);
            }

            setTrabajadorEditar(null);
            setMostrarModal(false);
          }}
          onCancelar={() => {
            setTrabajadorEditar(null);
            setMostrarModal(false);
          }}
        />
      </Modal>
    </>
  );
}

export default ManoObraPage;