import { useState } from "react";
import Button from "../../../../ui/Button/Button";
function AgregarMaterialForm({
  material,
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

      <h3>{material.nombre}</h3>

      <p>Unidad: {material.unidad}</p>

      <p>Precio: ${material.precio}</p>

      <div className="form-group">
        <label>Cantidad</label>

        <input
          type="number"
          min="1"
          value={cantidad}
          onChange={(e) => setCantidad(e.target.value)}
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

export default AgregarMaterialForm;