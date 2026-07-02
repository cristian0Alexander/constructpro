import { useEffect, useState } from "react";

import Button from "../../../ui/Button/Button";
import Input from "../../../ui/Input/Input";
import Textarea from "../../../ui/Textarea/Textarea";

import { materialVacio } from "../types/materialModel";

import "./MaterialForm.css";

function MaterialForm({
  materialInicial,
  onGuardar,
  onCancelar,
}) {
  const [material, setMaterial] = useState(materialVacio);

  useEffect(() => {
    if (materialInicial) {
      setMaterial(materialInicial);
    } else {
      setMaterial(materialVacio);
    }
  }, [materialInicial]);

  const cambiarValor = (e) => {
    setMaterial({
      ...material,
      [e.target.name]: e.target.value,
    });
  };

  const guardar = (e) => {
    e.preventDefault();

    if (!material.nombre.trim()) {
      alert("Debe ingresar el nombre del material.");
      return;
    }

    onGuardar(material);

    setMaterial(materialVacio);
  };

  return (
    <form
      onSubmit={guardar}
      className="material-form"
    >
      <div className="form-grid">
        <Input
          label="Código"
          name="codigo"
          value={material.codigo}
          onChange={cambiarValor}
        />

        <Input
          label="Nombre *"
          name="nombre"
          value={material.nombre}
          onChange={cambiarValor}
        />

        <Input
          label="Unidad"
          name="unidad"
          value={material.unidad}
          onChange={cambiarValor}
        />

        <Input
          label="Precio"
          type="number"
          name="precio"
          value={material.precio}
          onChange={cambiarValor}
        />

        <div className="full-width">
          <Textarea
            label="Descripción"
            name="descripcion"
            value={material.descripcion}
            onChange={cambiarValor}
          />
        </div>
      </div>

      <div className="form-actions">
        <Button
          variant="secondary"
          onClick={onCancelar}
        >
          Cancelar
        </Button>

        <Button type="submit">
          {materialInicial
            ? "Actualizar Material"
            : "Guardar Material"}
        </Button>
      </div>
    </form>
  );
}

export default MaterialForm;