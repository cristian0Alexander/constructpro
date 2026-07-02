import { useState } from "react";

import MainLayout from "../layout/MainLayout/MainLayout";

import Button from "../ui/Button/Button";
import Modal from "../ui/Modal/Modal";
import PageHeader from "../ui/PageHeader/PageHeader";
import SearchBar from "../ui/SearchBar/SearchBar";
import Table from "../ui/Table/Table";
import EmptyState from "../ui/EmptyState/EmptyState";

import MaterialForm from "../features/materiales/components/MaterialForm";
import useMateriales from "../features/materiales/hooks/useMateriales";

function Materiales() {

  const [buscar, setBuscar] = useState("");
  const [mostrarModal, setMostrarModal] = useState(false);
  const [materialEditar, setMaterialEditar] = useState(null);
const {
  materiales,
  crear,
  editar,
  eliminar,
} = useMateriales();
  const materialesFiltrados = materiales.filter((material) =>
    material.nombre.toLowerCase().includes(buscar.toLowerCase())
  );

  const columns = [
    { key: "codigo", title: "Código" },
    { key: "nombre", title: "Material" },
    { key: "unidad", title: "Unidad" },
    { key: "precio", title: "Precio" },
  ];

  return (
    <MainLayout>

      <PageHeader
        title="Materiales"
        subtitle="Administra el catálogo de materiales."
        actions={
         <Button
  onClick={() => {
    setMaterialEditar(null);
    setMostrarModal(true);
  }}
>
  + Nuevo Material
</Button>
        }
      />

      <SearchBar
        value={buscar}
        onChange={(e) => setBuscar(e.target.value)}
        placeholder="Buscar material..."
      />

      {materiales.length === 0 ? (

        <EmptyState
          title="No hay materiales"
          message="Agrega el primer material."
        />

      ) : (

        <Table
  columns={columns}
  data={materialesFiltrados}
  renderActions={(material) => (
    <>
      <Button
        variant="secondary"
        onClick={() => {
          setMaterialEditar(material);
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
              "¿Eliminar este material?"
            )
          ) {
            eliminar(material.id);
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
        isOpen={mostrarModal}
        onClose={() => setMostrarModal(false)}
        title="Nuevo Material"
      >
       <MaterialForm
  materialInicial={materialEditar}
  onGuardar={(material) => {
    if (materialEditar) {
      editar(material);
    } else {
      crear(material);
    }

    setMaterialEditar(null);
    setMostrarModal(false);
  }}
  onCancelar={() => {
    setMaterialEditar(null);
    setMostrarModal(false);
  }}
/>
      </Modal>

    </MainLayout>
  );
}

export default Materiales;