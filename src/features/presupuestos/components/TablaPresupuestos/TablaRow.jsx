import Button from "../../../../ui/Button/Button";

import EstadoBadge from "./EstadoBadge";

import { calcularTotalPresupuesto } from "../../utils/calculos";

function TablaRow({
  presupuesto,
  onAbrir,
  onDuplicar,
  onEliminar,
}) {
  const { total } =
    calcularTotalPresupuesto(
      presupuesto.partidas
    );

  return (
    <tr>
      <td>
        {presupuesto.proyecto ||
          "Sin nombre"}
      </td>

      <td>
        {presupuesto.clienteNombre ||
          "Sin cliente"}
      </td>

      <td>
        <EstadoBadge
          estado={presupuesto.estado}
        />
      </td>

      <td>{presupuesto.fecha}</td>

      <td>
        {presupuesto.partidas.length}
      </td>

      <td>
        <strong>
          ${total.toFixed(2)}
        </strong>
      </td>

      <td>
        <div
          style={{
            display: "flex",
            gap: "8px",
            flexWrap: "wrap",
          }}
        >
          <Button
            onClick={() =>
              onAbrir(presupuesto.id)
            }
          >
            Abrir
          </Button>

          <Button
            variant="secondary"
            onClick={() =>
              onDuplicar(
                presupuesto.id
              )
            }
          >
            Duplicar
          </Button>

          <Button
            variant="danger"
            onClick={() =>
              onEliminar(
                presupuesto.id
              )
            }
          >
            Eliminar
          </Button>
        </div>
      </td>
    </tr>
  );
}

export default TablaRow;