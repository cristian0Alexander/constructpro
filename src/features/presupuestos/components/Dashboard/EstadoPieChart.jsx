import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";

const COLORS = [
  "#fbbf24",
  "#22c55e",
  "#3b82f6",
  "#ef4444",
];

function EstadoPieChart({
  presupuestos,
}) {
  const estados = [
    "Borrador",
    "Aprobado",
    "Finalizado",
    "Cancelado",
  ];

  const data = estados.map((estado) => ({
    name: estado,
    value: presupuestos.filter(
      (p) => p.estado === estado
    ).length,
  }));

  return (
    <>
      <h2
        style={{
          marginBottom: 20,
          fontSize: 20,
        }}
      >
        Presupuestos por Estado
      </h2>

      <ResponsiveContainer
        width="100%"
        height={320}
      >
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={100}
            label
          >
            {data.map((entry, index) => (
              <Cell
                key={entry.name}
                fill={
                  COLORS[
                    index % COLORS.length
                  ]
                }
              />
            ))}
          </Pie>

          <Tooltip />

          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </>
  );
}

export default EstadoPieChart;