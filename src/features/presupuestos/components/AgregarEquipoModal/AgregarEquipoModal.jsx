import Modal from "../../../../ui/Modal/Modal";

import AgregarEquipoForm from "../AgregarEquipoForm/AgregarEquipoForm";

function AgregarEquipoModal({
  isOpen,
  onClose,
  onGuardar,
}) {
  return (
    <Modal
      isOpen={isOpen}
      title="Agregar Equipo"
      onClose={onClose}
    >
      <AgregarEquipoForm
        onGuardar={onGuardar}
        onCancelar={onClose}
      />
    </Modal>
  );
}

export default AgregarEquipoModal;