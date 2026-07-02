import { useState } from "react";

import Modal from "../../../../ui/Modal/Modal";
import AgregarMaterialForm from "../AgregarMaterialForm/AgregarMaterialForm";
import SeleccionMaterial from "../SeleccionMaterial/SeleccionMaterial";

function AgregarMaterialModal({
  isOpen,
  onClose,
  onGuardar,
}) {
  const [materialSeleccionado, setMaterialSeleccionado] = useState(null);

  const cerrar = () => {
    setMaterialSeleccionado(null);
    onClose();
  };

  const guardar = (cantidad) => {
    onGuardar(materialSeleccionado, cantidad);
    setMaterialSeleccionado(null);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={cerrar}
      title="Agregar Material"
    >
      {!materialSeleccionado ? (
        <SeleccionMaterial
          onSeleccionar={setMaterialSeleccionado}
        />
      ) : (
        <AgregarMaterialForm
          material={materialSeleccionado}
          onGuardar={guardar}
          onCancelar={() => setMaterialSeleccionado(null)}
        />
      )}
    </Modal>
  );
}

export default AgregarMaterialModal;