import styles from "./Table.module.css";

function Table({
  columns = [],
  data = [],
  renderActions,
}) {
  return (
    <div className={styles.container}>
      <table className={styles.table}>

        <thead>
          <tr>

            {columns.map((column) => (
              <th key={column.key}>
                {column.title}
              </th>
            ))}

            {renderActions && (
              <th className={styles.actionsHeader}>
                Acciones
              </th>
            )}

          </tr>
        </thead>

        <tbody>

          {data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length + (renderActions ? 1 : 0)}
                className={styles.empty}
              >
                No hay registros.
              </td>
            </tr>
          ) : (
            data.map((item) => (
              <tr key={item.id}>

                {columns.map((column) => (
                  <td key={column.key}>
                    {item[column.key]}
                  </td>
                ))}

                {renderActions && (
                  <td className={styles.actions}>
                    {renderActions(item)}
                  </td>
                )}

              </tr>
            ))
          )}

        </tbody>

      </table>
    </div>
  );
}

export default Table;