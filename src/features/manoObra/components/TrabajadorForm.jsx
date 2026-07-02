import { useEffect, useState } from "react";

import Button from "../../../ui/Button/Button";
import Input from "../../../ui/Input/Input";

import { crearTrabajador } from "../types/manoObraModel";

function TrabajadorForm({
  trabajadorInicial,
  onGuardar,
  onCancelar,
}) {
  const [trabajador, setTrabajador] = useState(
    crearTrabajador()
  );

  useEffect(() => {
    if (trabajadorInicial) {
      setTrabajador(trabajadorInicial);
    } else {
      setTrabajador(crearTrabajador());
    }
  }, [trabajadorInicial]);

  const cambiar = (e) => {
    setTrabajador({
      ...trabajador,
      [e.target.name]:
        e.target.name === "precio"
          ? Number(e.target.value)
          : e.target.value,
    });
  };

  const guardar = (e) => {
    e.preventDefault();

    if (!trabajador.nombre.trim()) {
      alert("Ingrese el cargo.");
      return;
    }

    onGuardar(trabajador);
  };

  return (
    <form onSubmit={guardar}>

      <Input
        label="Cargo"
        name="nombre"
        value={trabajador.nombre}
        onChange={cambiar}
      />

      <Input
        label="Unidad"
        name="unidad"
        value={trabajador.unidad}
        onChange={cambiar}
      />

      <Input
        label="Precio"
        type="number"
        name="precio"
        value={trabajador.precio}
        onChange={cambiar}
      />

      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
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
          {trabajadorInicial
            ? "Actualizar"
            : "Guardar"}
        </Button>
      </div>

    </form>
  );
}

export default TrabajadorForm;