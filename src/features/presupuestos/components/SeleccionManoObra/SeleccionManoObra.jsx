import useManoObra from "../../../manoObra/hooks/useManoObra";

function SeleccionManoObra({ onSeleccionar }) {
  const { trabajadores } = useManoObra();

  if (trabajadores.length === 0) {
    return (
      <p>No hay trabajadores registrados.</p>
    );
  }

  return (
    <div>
      {trabajadores.map((trabajador) => (
        <div
          key={trabajador.id}
          style={{
            border: "1px solid #ddd",
            padding: 12,
            marginBottom: 10,
            borderRadius: 8,
            cursor: "pointer",
          }}
          onClick={() =>
            onSeleccionar(trabajador)
          }
        >
          <strong>{trabajador.nombre}</strong>

          <div>
            {trabajador.unidad}
          </div>

          <div>
            ${trabajador.precio}
          </div>
        </div>
      ))}
    </div>
  );
}

export default SeleccionManoObra;