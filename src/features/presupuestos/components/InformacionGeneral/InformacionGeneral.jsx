import Input from "../../../../ui/Input/Input";
import Textarea from "../../../../ui/Textarea/Textarea";

function InformacionGeneral({
  presupuesto,
  onChange,
}) {
  return (
    <>

      <Input
        label="Proyecto"
        name="proyecto"
        value={presupuesto.proyecto}
        onChange={onChange}
      />

      <Input
        label="Ubicación"
        name="ubicacion"
        value={presupuesto.ubicacion}
        onChange={onChange}
      />

      <Input
        type="date"
        label="Fecha"
        name="fecha"
        value={presupuesto.fecha}
        onChange={onChange}
      />

      <Textarea
        label="Observaciones"
        name="observaciones"
        value={presupuesto.observaciones}
        onChange={onChange}
      />

    </>
  );
}

export default InformacionGeneral;