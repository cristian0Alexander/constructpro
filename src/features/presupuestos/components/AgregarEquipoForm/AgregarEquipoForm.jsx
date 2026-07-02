import { useState } from "react";

import Button from "../../../../ui/Button/Button";
import Input from "../../../../ui/Input/Input";

import useEquipos from "../../../equipos/hooks/useEquipos";

function AgregarEquipoForm({
  onGuardar,
  onCancelar,
}) {
  const { equipos } = useEquipos();

  const [equipoId, setEquipoId] = useState("");
  const [cantidad, setCantidad] = useState(1);

  const guardar = (e) => {
    e.preventDefault();

    const equipo = equipos.find(
      (e) => e.id === equipoId
    );

    if (!equipo) {
      alert("Seleccione un equipo.");
      return;
    }

    onGuardar({
      ...equipo,
      cantidad: Number(cantidad),
    });
  };

  return (
    <form onSubmit={guardar}>
      <label>Equipo</label>

      <select
        value={equipoId}
        onChange={(e) =>
          setEquipoId(e.target.value)
        }
      >
        <option value="">
          Seleccione...
        </option>

        {equipos.map((equipo) => (
          <option
            key={equipo.id}
            value={equipo.id}
          >
            {equipo.nombre}
          </option>
        ))}
      </select>

      <Input
        type="number"
        label="Cantidad"
        value={cantidad}
        onChange={(e) =>
          setCantidad(e.target.value)
        }
      />

      <div
        style={{
          display: "flex",
          gap: 10,
          marginTop: 20,
        }}
      >
        <Button
          variant="secondary"
          onClick={onCancelar}
        >
          Cancelar
        </Button>

        <Button type="submit">
          Agregar
        </Button>
      </div>
    </form>
  );
}

export default AgregarEquipoForm;