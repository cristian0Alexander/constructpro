import Modal from "../../../ui/Modal/Modal";
import ClienteForm from "./ClienteForm";

function ClienteModal({
  open,
  onClose,
  onGuardar,
}) {
  return (
    <Modal
      open={open}
      title="Nuevo Cliente"
      onClose={onClose}
    >
      <ClienteForm
        onGuardar={onGuardar}
        onCancelar={onClose}
      />
    </Modal>
  );
}

export default ClienteModal;