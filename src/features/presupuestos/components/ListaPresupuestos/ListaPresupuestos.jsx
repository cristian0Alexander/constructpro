import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Button from "../../../../ui/Button/Button";
import StatCard from "../../../../ui/StatCard/StatCard";
import DataTable from "../../../../ui/DataTable/DataTable";

import PresupuestoToolbar from "../Toolbar/PresupuestoToolbar";
import ViewToggle from "../Toolbar/ViewToggle";
import PresupuestoFilters from "../Toolbar/PresupuestoFilters";
import PresupuestoCard from "../PresupuestoCard/PresupuestoCard";

import usePresupuestos from "../../hooks/usePresupuestos";
import useToast from "../../../../ui/Toast/useToast";
import useConfirmDialog from "../../../../ui/ConfirmDialog/useConfirmDialog";

import {
  FaClipboardList,
  FaCheckCircle,
  FaRegEdit,
  FaDollarSign,
} from "react-icons/fa";

import styles from "./ListaPresupuestos.module.css";

function ListaPresupuestos() {
  const navigate = useNavigate();

  const toast = useToast();
  const confirm = useConfirmDialog();

  const [vista, setVista] = useState("cards");
  const [busqueda, setBusqueda] = useState("");

  const [filtros, setFiltros] = useState({
    proyecto: "",
    estado: "",
  });

  const {
    presupuestos,
    abrir,
    eliminar,
    duplicar,
  } = usePresupuestos();

  const columns = [
    {
      key: "proyecto",
      label: "Proyecto",
      sortable: true,
    },
    {
      key: "clienteNombre",
      label: "Cliente",
      sortable: true,
      render: (row) => row.clienteNombre || "-",
    },
    {
      key: "estado",
      label: "Estado",
      sortable: true,
    },
    {
      key: "fecha",
      label: "Fecha",
      sortable: true,
    },
    {
      key: "partidas",
      label: "Partidas",
      sortable: true,
      render: (row) => row.partidas.length,
    },
  ];

  const cambiarFiltro = (campo, valor) => {
    setFiltros((prev) => ({
      ...prev,
      [campo]: valor,
    }));
  };

  const presupuestosFiltrados = presupuestos.filter((presupuesto) => {
    const coincideBusqueda =
      `${presupuesto.proyecto} ${presupuesto.estado} ${presupuesto.clienteNombre || ""}`
        .toLowerCase()
        .includes(busqueda.toLowerCase());

    const coincideProyecto = presupuesto.proyecto
      .toLowerCase()
      .includes(filtros.proyecto.toLowerCase());

    const coincideEstado =
      filtros.estado === "" ||
      presupuesto.estado === filtros.estado;

    return (
      coincideBusqueda &&
      coincideProyecto &&
      coincideEstado
    );
  });

  /* ==========================
      Estadísticas
  ========================== */

  const totalPresupuestos = presupuestos.length;

  const aprobados = presupuestos.filter(
    (p) => p.estado === "Aprobado"
  ).length;

  const borradores = presupuestos.filter(
    (p) => p.estado === "Borrador"
  ).length;

  const montoTotal = presupuestos.reduce(
    (total, p) => total + Number(p.total || 0),
    0
  );

  /* ==========================
      Acciones
  ========================== */

  const abrirPresupuesto = (id) => {
    abrir(id);
    navigate("/presupuesto/nuevo");
  };

  const nuevoPresupuesto = () => {
    localStorage.removeItem(
      "construct_presupuesto_activo"
    );

    navigate("/presupuesto/nuevo");
  };

  const eliminarPresupuesto = async (id) => {
    const ok = await confirm(
      "¿Desea eliminar este presupuesto?"
    );

    if (!ok) return;

    eliminar(id);

    toast.mostrarToast(
      "Presupuesto eliminado",
      "success"
    );
  };

  const duplicarPresupuesto = (id) => {
    duplicar(id);

    toast.mostrarToast(
      "Presupuesto duplicado",
      "success"
    );
  };

  return (
    <div className={styles.container}>
      {/* Header */}

      <div className={styles.header}>
        <div>
          <h1>Presupuestos</h1>

          <p>
            Administra todos los presupuestos del
            sistema.
          </p>
        </div>

        <Button onClick={nuevoPresupuesto}>
          + Nuevo Presupuesto
        </Button>
      </div>

      {/* Buscador */}

      <PresupuestoToolbar
        busqueda={busqueda}
        onBuscar={setBusqueda}
      />

      {/* KPIs */}

      <div className={styles.stats}>
        <StatCard
          title="Presupuestos"
          value={totalPresupuestos}
          icon={<FaClipboardList />}
          color="blue"
        />

        <StatCard
          title="Aprobados"
          value={aprobados}
          icon={<FaCheckCircle />}
          color="green"
        />

        <StatCard
          title="Borradores"
          value={borradores}
          icon={<FaRegEdit />}
          color="orange"
        />

        <StatCard
          title="Monto Total"
          value={`$${montoTotal.toLocaleString()}`}
          icon={<FaDollarSign />}
          color="red"
        />
      </div>

      {/* Filtros */}

      <PresupuestoFilters
        filtros={filtros}
        onChange={cambiarFiltro}
      />

      {/* Vista */}

      <ViewToggle
        vista={vista}
        onCambiarVista={setVista}
      />

      {/* Contenido */}

      {presupuestosFiltrados.length === 0 ? (
        <div className={styles.empty}>
          No existen presupuestos.
        </div>
      ) : vista === "cards" ? (
        <div className={styles.grid}>
          {presupuestosFiltrados.map(
            (presupuesto) => (
              <PresupuestoCard
                key={presupuesto.id}
                presupuesto={presupuesto}
                onAbrir={abrirPresupuesto}
                onDuplicar={duplicarPresupuesto}
                onEliminar={eliminarPresupuesto}
              />
            )
          )}
        </div>
      ) : (
        <DataTable
          columns={columns}
          data={presupuestosFiltrados}
          renderActions={(row) => (
            <>
              <Button
                onClick={() =>
                  abrirPresupuesto(row.id)
                }
              >
                Abrir
              </Button>

              <Button
                variant="secondary"
                onClick={() =>
                  duplicarPresupuesto(row.id)
                }
              >
                Duplicar
              </Button>

              <Button
                variant="danger"
                onClick={() =>
                  eliminarPresupuesto(row.id)
                }
              >
                Eliminar
              </Button>
            </>
          )}
        />
      )}
    </div>
  );
}

export default ListaPresupuestos;