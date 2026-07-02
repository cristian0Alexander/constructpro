import Button from "../../../../ui/Button/Button";
import styles from "./MaterialesPartida.module.css";
import { FaTrash } from "react-icons/fa";
import useToast from "../../../../ui/Toast/useToast";
function MaterialesPartida({
  materiales = [],
  onAgregar,
  onEliminar,
  onActualizar,
}) {
  const total = materiales.reduce(
    (acumulado, material) =>
      acumulado +
      Number(material.cantidad) *
        Number(material.precio),
    0
  );

  const cambiarCantidad = (
    material,
    cantidad
  ) => {
    onActualizar({
      ...material,
      cantidad: Number(cantidad),
    });
  };

  const cambiarPrecio = (
    material,
    precio
  ) => {
    onActualizar({
      ...material,
      precio: Number(precio),
    });
  };

const { mostrarToast } = useToast();

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h4>🧱 Materiales</h4>

        <Button
          variant="secondary"
          onClick={onAgregar}
        >
          + Agregar Material
        </Button>
      </div>

      {materiales.length === 0 ? (
        <div className={styles.empty}>
          No hay materiales agregados.
        </div>
      ) : (
        <>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Material</th>
                <th>Cantidad</th>
                <th>Unidad</th>
                <th>P. Unitario</th>
                <th>Subtotal</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {materiales.map((material) => (
                <tr key={material.id}>
                  <td>{material.nombre}</td>

                  <td>
                    <input
                      className={styles.input}
                      type="number"
                      min="0"
                      step="0.01"
                      value={material.cantidad}
                      onChange={(e) =>
                        cambiarCantidad(
                          material,
                          e.target.value
                        )
                      }
                    />
                  </td>

                  <td>{material.unidad}</td>

                  <td>
                    <input
                      className={styles.input}
                      type="number"
                      min="0"
                      step="0.01"
                      value={material.precio}
                      onChange={(e) =>
                        cambiarPrecio(
                          material,
                          e.target.value
                        )
                      }
                    />
                  </td>

                  <td className={styles.subtotal}>
                    $
                    {(
                      Number(material.cantidad) *
                      Number(material.precio)
                    ).toFixed(2)}
                  </td>

                  <td>
                  <Button
  variant="danger"
  icon={<FaTrash />}
  onClick={async () => {

    const ok = await confirmar({
      title: "Eliminar material",
      message: `¿Deseas eliminar "${material.nombre}"?`,
    });

    if (!ok) return;

    onEliminar(material.id);

    mostrarToast(
      "Material eliminado correctamente",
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
            Total Materiales: $
            {total.toFixed(2)}
          </div>
        </>
      )}
    </div>
  );
}

export default MaterialesPartida;