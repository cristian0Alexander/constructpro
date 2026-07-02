import { useState } from "react";

import Button from "../../../../ui/Button/Button";

function AgregarManoObraForm({
  trabajador,
  onGuardar,
  onCancelar,
}) {
  const [cantidad, setCantidad] = useState(1);

  const guardar = (e) => {
    e.preventDefault();

    onGuardar(Number(cantidad));
  };

  return (
    <form onSubmit={guardar}>
      <h3>{trabajador.nombre}</h3>

      <p>Unidad: {trabajador.unidad}</p>

      <p>Precio: ${trabajador.precio}</p>

      <div className="form-group">
        <label>Cantidad</label>

        <input
          type="number"
          min="1"
          value={cantidad}
          onChange={(e) =>
            setCantidad(e.target.value)
          }
        />
      </div>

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
          Agregar
        </Button>
      </div>
    </form>
  );
}

export default AgregarManoObraForm;