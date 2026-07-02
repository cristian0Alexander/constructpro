import Button from "../../../../ui/Button/Button";
import styles from "./ManoObraPartida.module.css";

function ManoObraPartida({
  manoObra = [],
  onAgregar,
  onEliminar,
  onActualizar,
}) {
  const total = manoObra.reduce(
    (acumulado, trabajador) =>
      acumulado +
      Number(trabajador.cantidad) *
      Number(trabajador.precio),
    0
  );

  const cambiarCantidad = (
    trabajador,
    cantidad
  ) => {
    onActualizar({
      ...trabajador,
      cantidad: Number(cantidad),
    });
  };

  const cambiarPrecio = (
    trabajador,
    precio
  ) => {
    onActualizar({
      ...trabajador,
      precio: Number(precio),
    });
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h4>👷 Mano de Obra</h4>

        <Button
          variant="secondary"
          onClick={onAgregar}
        >
          + Agregar Mano de Obra
        </Button>
      </div>

      {manoObra.length === 0 ? (
        <div className={styles.empty}>
          No hay mano de obra agregada.
        </div>
      ) : (
        <>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Trabajador</th>
                <th>Cantidad</th>
                <th>Unidad</th>
                <th>Precio</th>
                <th>Subtotal</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {manoObra.map((trabajador) => (
                <tr key={trabajador.id}>
                  <td>{trabajador.nombre}</td>

                  <td>
                    <input
                      className={styles.input}
                      type="number"
                      min="0"
                      step="0.01"
                      value={trabajador.cantidad}
                      onChange={(e) =>
                        cambiarCantidad(
                          trabajador,
                          e.target.value
                        )
                      }
                    />
                  </td>

                  <td>{trabajador.unidad}</td>

                  <td>
                    <input
                      className={styles.input}
                      type="number"
                      min="0"
                      step="0.01"
                      value={trabajador.precio}
                      onChange={(e) =>
                        cambiarPrecio(
                          trabajador,
                          e.target.value
                        )
                      }
                    />
                  </td>

                  <td className={styles.subtotal}>
                    $
                    {(
                      Number(trabajador.cantidad) *
                      Number(trabajador.precio)
                    ).toFixed(2)}
                  </td>

                  <td>
                    <Button
                      variant="secondary"
                      onClick={() => {
                        if (
                          window.confirm(
                            `¿Eliminar ${trabajador.nombre}?`
                          )
                        ) {
                          onEliminar(trabajador.id);
                        }
                      }}
                    >
                      🗑 Eliminar
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className={styles.total}>
            Total Mano de Obra: $
            {total.toFixed(2)}
          </div>
        </>
      )}
    </div>
  );
}

export default ManoObraPartida;