import MainLayout from "../layout/MainLayout/MainLayout";
import PresupuestoForm from "../features/presupuestos/components/PresupuestoForm";

function NuevoPresupuesto() {
    console.log("✅ NuevoPresupuesto se renderizó");

  return (
    <MainLayout>
      <PresupuestoForm />
    </MainLayout>
  );
}

export default NuevoPresupuesto;