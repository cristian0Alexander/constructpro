import styles from "./DataTable.module.css";

function DataTableHeader({
  columns,
  sortBy,
  direction,
  onSort,
}) {
  const icono = (key) => {
    if (sortBy !== key) return "↕";

    return direction === "asc"
      ? "▲"
      : "▼";
  };

  return (
    <thead>
      <tr>
        {columns.map((column) => (
          <th
            key={column.key}
            className={styles.header}
            onClick={() =>
              column.sortable &&
              onSort(column.key)
            }
          >
            <div className={styles.headerContent}>
              <span>{column.label}</span>

              {column.sortable && (
                <span className={styles.sortIcon}>
                  {icono(column.key)}
                </span>
              )}
            </div>
          </th>
        ))}

        <th>Acciones</th>
      </tr>
    </thead>
  );
}

export default DataTableHeader;