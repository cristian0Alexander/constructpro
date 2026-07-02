import styles from "./PresupuestoFilters.module.css";

function PresupuestoFilters({
  filtros,
  onChange,
}) {
  return (
    <div className={styles.container}>
      <input
        type="text"
        placeholder="Buscar proyecto..."
        value={filtros.proyecto}
        onChange={(e) =>
          onChange("proyecto", e.target.value)
        }
      />

      <select
        value={filtros.estado}
        onChange={(e) =>
          onChange("estado", e.target.value)
        }
      >
        <option value="">
          Todos los estados
        </option>

        <option value="Borrador">
          Borrador
        </option>

        <option value="Aprobado">
          Aprobado
        </option>

        <option value="Finalizado">
          Finalizado
        </option>

        <option value="Cancelado">
          Cancelado
        </option>
      </select>
    </div>
  );
}

export default PresupuestoFilters;