function TablaHeader({
  ordenar,
  sortBy,
  direction,
}) {
  const icono = (campo) => {
    if (sortBy !== campo) return "↕";

    return direction === "asc"
      ? "▲"
      : "▼";
  };

  return (
    <thead>
      <tr>
        <th onClick={() => ordenar("proyecto")}>
          Proyecto {icono("proyecto")}
        </th>

        <th onClick={() => ordenar("clienteNombre")}>
          Cliente {icono("clienteNombre")}
        </th>

        <th onClick={() => ordenar("estado")}>
          Estado {icono("estado")}
        </th>

        <th onClick={() => ordenar("fecha")}>
          Fecha {icono("fecha")}
        </th>

        
<th onClick={() => ordenar("partidas")}>
  Partidas {icono("partidas")}
</th>

<th onClick={() => ordenar("total")}>
  Total {icono("total")}
</th>
       

        <th>Acciones</th>
      </tr>
    </thead>
  );
}

export default TablaHeader;