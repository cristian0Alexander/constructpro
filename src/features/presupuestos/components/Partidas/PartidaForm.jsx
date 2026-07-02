import { useState } from "react";

import Button from "../../../../ui/Button/Button";
import Input from "../../../../ui/Input/Input";
import Textarea from "../../../../ui/Textarea/Textarea";

const partidaInicial = {
  nombre: "",
  descripcion: "",
};

function PartidaForm({ onGuardar, onCancelar }) {
  const [partida, setPartida] = useState(partidaInicial);

  const cambiarValor = (e) => {
    setPartida({
      ...partida,
      [e.target.name]: e.target.value,
    });
  };

  const guardar = (e) => {
    e.preventDefault();

    if (!partida.nombre.trim()) {
      alert("Debe ingresar el nombre de la partida.");
      return;
    }

    onGuardar(partida);

    setPartida(partidaInicial);
  };

  return (
    <form onSubmit={guardar}>

      <Input
        label="Nombre de la partida"
        name="nombre"
        value={partida.nombre}
        onChange={cambiarValor}
      />

      <Textarea
        label="Descripción"
        name="descripcion"
        value={partida.descripcion}
        onChange={cambiarValor}
      />

      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          gap: "10px",
          marginTop: "20px",
        }}
      >
        <Button
          variant="secondary"
          onClick={onCancelar}
        >
          Cancelar
        </Button>

        <Button type="submit">
          Guardar
        </Button>

      </div>

    </form>
  );
}

export default PartidaForm;