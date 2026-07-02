import DataTable from "../../../ui/DataTable/DataTable";
import Button from "../../../ui/Button/Button";

function ClienteTable({
  clientes,
  onEditar,
  onEliminar,
}) {
  const columns = [
    {
      key: "nombre",
      title: "Nombre",
    },
    {
      key: "telefono",
      title: "Teléfono",
    },
    {
      key: "correo",
      title: "Correo",
    },
    {
      key: "estado",
      title: "Estado",
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={clientes}
      emptyMessage="No hay clientes registrados."
      actions={(cliente) => (
        <>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => onEditar(cliente)}
          >
            Editar
          </Button>

          <Button
            size="sm"
            variant="danger"
            onClick={() => onEliminar(cliente.id)}
          >
            Eliminar
          </Button>
        </>
      )}
    />
  );
}

export default ClienteTable;