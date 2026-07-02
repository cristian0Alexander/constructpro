function DataTableBody({
  columns,
  data,
  renderActions,
}) {
  return (
    <tbody>
      {data.map((row) => (
        <tr key={row.id}>
          {columns.map((column) => (
            <td key={column.key}>
              {column.render
                ? column.render(row)
                : row[column.key]}
            </td>
          ))}

          <td>
            {renderActions &&
              renderActions(row)}
          </td>
        </tr>
      ))}
    </tbody>
  );
}

export default DataTableBody;