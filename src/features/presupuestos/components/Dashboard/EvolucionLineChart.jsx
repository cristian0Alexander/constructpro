import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

function EvolucionLineChart({
  presupuestos,
}) {
  const meses = [
    "Ene",
    "Feb",
    "Mar",
    "Abr",
    "May",
    "Jun",
    "Jul",
    "Ago",
    "Sep",
    "Oct",
    "Nov",
    "Dic",
  ];

  const data = meses.map((mes, index) => ({
    mes,
    cantidad: presupuestos.filter((p) => {
      if (!p.createdAt) return false;

      const fecha = new Date(p.createdAt);

      return fecha.getMonth() === index;
    }).length,
  }));

  return (
    <>
      <h2
        style={{
          marginBottom: 20,
          fontSize: 20,
        }}
      >
        Evolución Mensual
      </h2>

      <ResponsiveContainer
        width="100%"
        height={320}
      >
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="mes" />

          <YAxis allowDecimals={false} />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="cantidad"
            stroke="#2563eb"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </>
  );
}

export default EvolucionLineChart;