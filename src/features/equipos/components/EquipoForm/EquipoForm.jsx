import { useState } from "react";

import Button from "../../../../ui/Button/Button";
import Input from "../../../../ui/Input/Input";

import { crearEquipo } from "../../types/equipoModel";

function EquipoForm({
  onGuardar,
  onCancelar,
}) {
  const [equipo, setEquipo] = useState(
    crearEquipo()
  );

  const cambiar = (e) => {
    setEquipo({
      ...equipo,
      [e.target.name]: e.target.value,
    });
  };

  const guardar = (e) => {
    e.preventDefault();

    if (!equipo.nombre.trim()) {
      alert("Ingrese el nombre del equipo.");
      return;
    }

    onGuardar({
      ...equipo,
      precio: Number(equipo.precio),
    });

    setEquipo(crearEquipo());
  };

  return (
    <form onSubmit={guardar}>
      <Input
        label="Equipo"
        name="nombre"
        value={equipo.nombre}
        onChange={cambiar}
      />

      <Input
        label="Unidad"
        name="unidad"
        value={equipo.unidad}
        onChange={cambiar}
      />

      <Input
        label="Precio"
        type="number"
        name="precio"
        value={equipo.precio}
        onChange={cambiar}
      />

      <div
        style={{
          marginTop:20,
          display:"flex",
          gap:10,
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

export default EquipoForm;