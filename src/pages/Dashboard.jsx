import MainLayout from "../layout/MainLayout/MainLayout";

import Container from "../ui/Layout/Container";
import Grid from "../ui/Layout/Grid";
import Card from "../ui/Card/Card";
import StatCard from "../ui/StatCard/StatCard";

import useClientes from "../features/clientes/hooks/useClientes";
import useDashboard from "../features/dashboard/hooks/useDashboard";

import {
  FaUsers,
  FaCube,
  FaFileInvoiceDollar,
  FaBuilding,
  FaArrowUp,
} from "react-icons/fa";

import styles from "./Dashboard.module.css";

function Dashboard() {

  const { clientes } = useClientes();

  const stats = useDashboard(clientes);

  return (

    <MainLayout>

      <Container>

        <div className={styles.header}>

          <div>

            <h1>Dashboard</h1>

            <p>
              Bienvenido nuevamente.
              Aquí tienes un resumen del sistema.
            </p>

          </div>

          <div className={styles.badge}>

            <FaArrowUp />

            Sistema Operativo

          </div>

        </div>

        <Grid columns={4}>

          <StatCard
            title="Clientes"
            value={stats.clientes}
            icon={<FaUsers />}
            color="blue"
          />

          <StatCard
            title="Materiales"
            value={stats.materiales}
            icon={<FaCube />}
            color="green"
          />

          <StatCard
            title="Presupuestos"
            value={stats.presupuestos}
            icon={<FaFileInvoiceDollar />}
            color="orange"
          />

          <StatCard
            title="Proyectos"
            value={stats.proyectos}
            icon={<FaBuilding />}
            color="red"
          />

        </Grid>

        <Grid columns={2}>

          <Card
            title="Últimos Presupuestos"
            subtitle="Actividad reciente"
          >

            <div className={styles.empty}>

              No hay presupuestos registrados.

            </div>

          </Card>

          <Card
            title="Actividad"
            subtitle="Resumen del sistema"
          >

            <ul className={styles.activity}>

              <li>
                Clientes registrados:
                <strong>{stats.clientes}</strong>
              </li>

              <li>
                Materiales:
                <strong>{stats.materiales}</strong>
              </li>

              <li>
                Presupuestos:
                <strong>{stats.presupuestos}</strong>
              </li>

              <li>
                Proyectos:
                <strong>{stats.proyectos}</strong>
              </li>

            </ul>

          </Card>

        </Grid>

      </Container>

    </MainLayout>

  );

}

export default Dashboard;