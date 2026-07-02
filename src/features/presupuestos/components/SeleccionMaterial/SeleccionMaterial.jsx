import { useState } from "react";

import Button from "../../../../ui/Button/Button";
import Input from "../../../../ui/Input/Input";

import useMateriales from "../../../materiales/hooks/useMateriales";

function SeleccionMaterial({ onSeleccionar }) {
  const { materiales } = useMateriales();

  const [buscar, setBuscar] = useState("");

  const filtrados = materiales.filter((material) =>
    material.nombre.toLowerCase().includes(buscar.toLowerCase())
  );

  return (
    <>
      <Input
        placeholder="Buscar material..."
        value={buscar}
        onChange={(e) => setBuscar(e.target.value)}
      />

      <div style={{ marginTop: 20 }}>
        {filtrados.length === 0 ? (
          <p>No hay materiales registrados.</p>
        ) : (
          filtrados.map((material) => (
            <div
              key={material.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "12px 0",
                borderBottom: "1px solid #eee",
              }}
            >
              <div>
                <strong>{material.nombre}</strong>
                <br />
                {material.unidad} • ${material.precio}
              </div>

             <Button
  onClick={() => {
    console.log(material);
    alert("Botón presionado");
    onSeleccionar(material);
  }}
>
  Agregar
</Button>
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default SeleccionMaterial;