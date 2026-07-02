import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../../ui/Button/Button";
import Modal from "../../../ui/Modal/Modal";

import InformacionGeneral from "./InformacionGeneral/InformacionGeneral";
import Partidas from "./Partidas/Partidas";
import PartidaForm from "./Partidas/PartidaForm";
import ResumenFinanciero from "./ResumenFinanciero/ResumenFinanciero";

import usePresupuesto from "../hooks/usePresupuesto";
import useToast from "../../../ui/Toast/useToast";

import styles from "./PresupuestoForm.module.css";

function PresupuestoForm() {
  console.log("🔥 PresupuestoForm se renderizó");

  const [mostrarModal, setMostrarModal] = useState(false);

  const toast = useToast();

  console.log("TOAST =", toast);

  const {
    presupuesto,
    actualizarCampo,
    agregarPartida,
  } = usePresupuesto();

  const guardarPartida = (datos) => {
    agregarPartida(datos);
    setMostrarModal(false);

    if (toast) {
      toast.mostrarToast(
        "Partida agregada correctamente",
        "success"
      );
    }
  };

  const guardarPresupuesto = () => {
    console.log("Presupuesto:", presupuesto);

    if (toast) {
      toast.mostrarToast(
        "Presupuesto guardado correctamente",
        "success"
      );
    } else {
      console.error("Toast no disponible");
    }
  };

  const navigate = useNavigate();
  const abrirVistaPrevia = () => {
  guardarPresupuesto();

  navigate("/presupuesto/preview");
};

const imprimirPresupuesto = () => {
  guardarPresupuesto();

  window.open(
    "/presupuesto/preview?print=true",
    "_blank"
  );
};

const exportarPDF = () => {
  guardarPresupuesto();

  window.open(
    "/presupuesto/preview?pdf=true",
    "_blank"
  );
};
  return (
    


  <>
    <div className={styles.container}>

      <div className={styles.header}>

        <div>

          <h1>Nuevo Presupuesto</h1>

          <p>
            Complete la información del proyecto y agregue las partidas.
          </p>

        </div>

        <span className={styles.status}>
          Borrador
        </span>

      </div>

      <div className={styles.topSection}>

        <div className={styles.left}>

          <InformacionGeneral
            presupuesto={presupuesto}
            onChange={actualizarCampo}
          />

        </div>

        <div className={styles.right}>

          <ResumenFinanciero />

        </div>

      </div>

      <Partidas
        partidas={presupuesto.partidas}
        onAgregar={() => setMostrarModal(true)}
      />

      <div className={styles.actions}>
        <Button
  variant="secondary"
  onClick={abrirVistaPrevia}
>
  Vista previa
</Button>

<Button
  variant="secondary"
  onClick={exportarPDF}
>
  Exportar PDF
</Button>

<Button
  variant="secondary"
  onClick={imprimirPresupuesto}
>
  Imprimir
</Button>
      
      </div>

    </div>

    <Modal
      isOpen={mostrarModal}
      onClose={() => setMostrarModal(false)}
      title="Nueva Partida"
    >
      <PartidaForm
        onGuardar={guardarPartida}
        onCancelar={() => setMostrarModal(false)}
      />
    </Modal>
  </>
);

}

export default PresupuestoForm;