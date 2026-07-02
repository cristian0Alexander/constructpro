function EmptyState({ columns }) {
  return (
    <tbody>
      <tr>
        <td
          colSpan={columns}
          style={{
            textAlign: "center",
            padding: "50px",
            color: "#64748b",
          }}
        >
          No existen registros.
        </td>
      </tr>
    </tbody>
  );
}

export default EmptyState;