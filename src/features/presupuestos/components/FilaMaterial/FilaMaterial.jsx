import { useState } from "react";

import Button from "../../../../ui/Button/Button";

function FilaMaterial({
  material,
  partidaId,
  onActualizar,
  onEliminar,
}) {
  const [datos, setDatos] = useState(material);
  const [editando, setEditando] = useState(false);

  const cambiarValor = (e) => {
    setDatos({
      ...datos,
      [e.target.name]:
        e.target.name === "cantidad" ||
        e.target.name === "precio"
          ? Number(e.target.value)
          : e.target.value,
    });
  };

  const guardar = () => {
    onActualizar(partidaId, datos);
    setEditando(false);
  };

  return (
    <tr>
      <td>{datos.nombre}</td>

      <td>
        {editando ? (
          <input
            type="number"
            name="cantidad"
            value={datos.cantidad}
            onChange={cambiarValor}
            style={{ width: 70 }}
          />
        ) : (
          datos.cantidad
        )}
      </td>

      <td>{datos.unidad}</td>

      <td>
        {editando ? (
          <input
            type="number"
            step="0.01"
            name="precio"
            value={datos.precio}
            onChange={cambiarValor}
            style={{ width: 90 }}
          />
        ) : (
          `$${Number(datos.precio).toFixed(2)}`
        )}
      </td>

      <td>
        $
        {(datos.cantidad * datos.precio).toFixed(2)}
      </td>

      <td
        style={{
          display: "flex",
          gap: 8,
        }}
      >
        {editando ? (
          <Button onClick={guardar}>
            💾
          </Button>
        ) : (
          <Button
            variant="secondary"
            onClick={() => setEditando(true)}
          >
            ✏️
          </Button>
        )}

        <Button
          variant="secondary"
          onClick={() => onEliminar(material.id)}
        >
          🗑
        </Button>
      </td>
    </tr>
  );
}

export default FilaMaterial;