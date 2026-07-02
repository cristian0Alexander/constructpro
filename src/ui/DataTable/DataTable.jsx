import styles from "./DataTable.module.css";

function DataTable({
  columns = [],
  data = [],
  emptyMessage = "No hay registros",
  actions,
}) {
  if (!data.length) {
    return (
      <div className={styles.empty}>
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>

        <thead>

          <tr>

            {columns.map((column) => (

              <th key={column.key}>
                {column.title}
              </th>

            ))}

            {actions && <th></th>}

          </tr>

        </thead>

        <tbody>

          {data.map((row) => (

            <tr key={row.id}>

              {columns.map((column) => (

                <td
  key={column.key}
  data-label={column.title}
>
  {row[column.key]}
</td>
              ))}

              {actions && (

                <td
  className={styles.actions}
  data-label="Acciones"
></td>
              )}

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default DataTable;