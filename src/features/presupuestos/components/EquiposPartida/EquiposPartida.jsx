import Button from "../../../../ui/Button/Button";
import styles from "./EquiposPartida.module.css";

import { FaTrash } from "react-icons/fa";

import useToast from "../../../../ui/Toast/useToast";

function EquiposPartida({
  equipos = [],
  onAgregar,
  onEliminar,
  onActualizar,
}) {

  const { mostrarToast } = useToast();

  const total = equipos.reduce(
    (acumulado, equipo) =>
      acumulado +
      Number(equipo.cantidad) *
        Number(equipo.precio),
    0
  );

  const cambiarCantidad = (
    equipo,
    cantidad
  ) => {
    onActualizar({
      ...equipo,
      cantidad: Number(cantidad),
    });
  };

  const cambiarPrecio = (
    equipo,
    precio
  ) => {
    onActualizar({
      ...equipo,
      precio: Number(precio),
    });
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h4>🚜 Equipos</h4>

        <Button
          variant="secondary"
          onClick={onAgregar}
        >
          + Agregar Equipo
        </Button>
      </div>

      {equipos.length === 0 ? (
        <div className={styles.empty}>
          No hay equipos agregados.
        </div>
      ) : (
        <>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Equipo</th>
                <th>Cantidad</th>
                <th>Unidad</th>
                <th>Precio</th>
                <th>Subtotal</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {equipos.map((equipo) => (
                <tr key={equipo.id}>
                  <td>{equipo.nombre}</td>

                  <td>
                    <input
                      className={styles.input}
                      type="number"
                      min="0"
                      step="0.01"
                      value={equipo.cantidad}
                      onChange={(e) =>
                        cambiarCantidad(
                          equipo,
                          e.target.value
                        )
                      }
                    />
                  </td>

                  <td>{equipo.unidad}</td>

                  <td>
                    <input
                      className={styles.input}
                      type="number"
                      min="0"
                      step="0.01"
                      value={equipo.precio}
                      onChange={(e) =>
                        cambiarPrecio(
                          equipo,
                          e.target.value
                        )
                      }
                    />
                  </td>

                  <td className={styles.subtotal}>
                    $
                    {(
                      Number(equipo.cantidad) *
                      Number(equipo.precio)
                    ).toFixed(2)}
                  </td>

                  <td>
                    <Button
                      variant="danger"
                      icon={<FaTrash />}
                      onClick={async () => {
                        const ok =
                          await confirmar({
                            title:
                              "Eliminar equipo",
                            message: `¿Deseas eliminar "${equipo.nombre}"?`,
                          });

                        if (!ok) return;

                        onEliminar(equipo.id);

                        mostrarToast(
                          "Equipo eliminado correctamente",
                          "success"
                        );
                      }}
                    >
                      Eliminar
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className={styles.total}>
            Total Equipos: $
            {total.toFixed(2)}
          </div>
        </>
      )}
    </div>
  );
}

export default EquiposPartida;