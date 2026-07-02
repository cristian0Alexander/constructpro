import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Clientes from "./pages/Clientes";
import Materiales from "./pages/Materiales";
import NuevoPresupuesto from "./pages/NuevoPresupuesto";
import Presupuestos from "./pages/Presupuestos";
import Reportes from "./pages/Reportes";
import Configuracion from "./pages/Configuracion";
import ManoObra from "./pages/ManoObra";
import Equipos from "./pages/Equipos";
import PresupuestoPreview from "./pages/PresupuestoPreview";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />

        <Route
          path="/presupuestos"
          element={<Presupuestos />}
        />

        <Route
          path="/presupuesto/nuevo"
          element={<NuevoPresupuesto />}
        />

        <Route
          path="/clientes"
          element={<Clientes />}
        />

        <Route
          path="/materiales"
          element={<Materiales />}
        />

        <Route
          path="/mano-obra"
          element={<ManoObra />}
        />

        <Route
          path="/equipos"
          element={<Equipos />}
        />

        <Route
          path="/reportes"
          element={<Reportes />}
        />

        <Route
          path="/configuracion"
          element={<Configuracion />}
        />
        <Route
  path="/presupuesto/preview"
  element={<PresupuestoPreview />}
/>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
