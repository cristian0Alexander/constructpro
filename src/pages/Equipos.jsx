import { useState } from "react";

import MainLayout from "../layout/MainLayout/MainLayout";

import Button from "../ui/Button/Button";
import Modal from "../ui/Modal/Modal";

import useEquipos from "../features/equipos/hooks/useEquipos";

import EquipoForm from "../features/equipos/components/EquipoForm/EquipoForm";

function Equipos() {
  const [mostrarModal, setMostrarModal] =
    useState(false);

  const {
    equipos,
    crear,
    eliminar,
  } = useEquipos();

  return (
    <MainLayout>
      <div
        style={{
          display:"flex",
          justifyContent:"space-between",
          marginBottom:25,
        }}
      >
        <h1>Equipos</h1>

        <Button
          onClick={() =>
            setMostrarModal(true)
          }
        >
          Nuevo Equipo
        </Button>
      </div>

      <table
        style={{
          width:"100%",
        }}
      >
        <thead>
          <tr>
            <th>Equipo</th>
            <th>Unidad</th>
            <th>Precio</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {equipos.map((equipo) => (
            <tr key={equipo.id}>
              <td>{equipo.nombre}</td>

              <td>{equipo.unidad}</td>

              <td>${equipo.precio}</td>

              <td>
                <Button
                  variant="danger"
                  onClick={() =>
                    eliminar(equipo.id)
                  }
                >
                  Eliminar
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Modal
        isOpen={mostrarModal}
        title="Nuevo Equipo"
        onClose={() =>
          setMostrarModal(false)
        }
      >
        <EquipoForm
          onGuardar={(equipo) => {
            crear(equipo);

            setMostrarModal(false);
          }}
          onCancelar={() =>
            setMostrarModal(false)
          }
        />
      </Modal>
    </MainLayout>
  );
}

export default Equipos;