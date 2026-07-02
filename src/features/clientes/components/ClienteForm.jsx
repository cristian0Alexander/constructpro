import { useState } from "react";

import Button from "../../../ui/Button/Button";
import Input from "../../../ui/Input/Input";
import Textarea from "../../../ui/Textarea/Textarea";

import { clienteVacio } from "../types/clienteModel";

import "./ClienteForm.css";

function ClienteForm({
  onGuardar,
  onCancelar,
}) {
  const [cliente, setCliente] =
    useState(clienteVacio);

  const cambiarValor = (e) => {
    setCliente((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const guardar = (e) => {
    e.preventDefault();

    if (!cliente.nombre.trim()) {
      alert(
        "Debe ingresar el nombre del cliente."
      );
      return;
    }

    onGuardar(cliente);

    setCliente(clienteVacio);
  };

  const esEmpresa =
    cliente.tipoPersona === "Jurídica";

  return (
    <form
      className="cliente-form"
      onSubmit={guardar}
    >
      <div className="form-grid">

        <div>
          <label>
            Tipo de Persona
          </label>

          <select
            name="tipoPersona"
            value={cliente.tipoPersona}
            onChange={cambiarValor}
          >
            <option value="Natural">
              Persona Natural
            </option>

            <option value="Jurídica">
              Persona Jurídica
            </option>
          </select>
        </div>

        <Input
          label={
            esEmpresa
              ? "Representante"
              : "Nombre"
          }
          name="nombre"
          value={cliente.nombre}
          onChange={cambiarValor}
        />

        {esEmpresa && (
          <Input
            label="Empresa"
            name="empresa"
            value={cliente.empresa}
            onChange={cambiarValor}
          />
        )}

        <Input
          label="Teléfono"
          name="telefono"
          value={cliente.telefono}
          onChange={cambiarValor}
        />

        <Input
          label="Correo"
          type="email"
          name="correo"
          value={cliente.correo}
          onChange={cambiarValor}
        />

        <Input
          label="Dirección"
          name="direccion"
          value={cliente.direccion}
          onChange={cambiarValor}
        />

        {!esEmpresa && (
          <Input
            label="DUI"
            name="dui"
            value={cliente.dui}
            onChange={cambiarValor}
          />
        )}

        <Input
          label="NIT"
          name="nit"
          value={cliente.nit}
          onChange={cambiarValor}
        />

        <div className="full-width">
          <Textarea
            label="Observaciones"
            name="observaciones"
            value={
              cliente.observaciones
            }
            onChange={cambiarValor}
          />
        </div>

      </div>

      <div className="form-actions">
        <Button
          variant="secondary"
          type="button"
          onClick={onCancelar}
        >
          Cancelar
        </Button>

        <Button type="submit">
          Guardar Cliente
        </Button>
      </div>
    </form>
  );
}

export default ClienteForm;