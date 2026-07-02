import { useState } from "react";

import Modal from "../../../../ui/Modal/Modal";

import SeleccionManoObra from "../SeleccionManoObra/SeleccionManoObra";
import AgregarManoObraForm from "../AgregarManoObraForm/AgregarManoObraForm";

function AgregarManoObraModal({
  isOpen,
  onClose,
  onGuardar,
}) {
  const [trabajadorSeleccionado, setTrabajadorSeleccionado] =
    useState(null);

  const cerrar = () => {
    setTrabajadorSeleccionado(null);
    onClose();
  };

  const guardar = (cantidad) => {
    onGuardar(
      trabajadorSeleccionado,
      cantidad
    );

    setTrabajadorSeleccionado(null);
  };

  return (
    <Modal
      open={isOpen}
      title="Agregar Mano de Obra"
      onClose={cerrar}
    >
      {!trabajadorSeleccionado ? (
        <SeleccionManoObra
          onSeleccionar={setTrabajadorSeleccionado}
        />
      ) : (
        <AgregarManoObraForm
          trabajador={trabajadorSeleccionado}
          onGuardar={guardar}
          onCancelar={() =>
            setTrabajadorSeleccionado(null)
          }
        />
      )}
    </Modal>
  );
}

export default AgregarManoObraModal;