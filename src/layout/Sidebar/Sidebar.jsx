import { useState } from "react";
import { NavLink } from "react-router-dom";

import {
  FaHome,
  FaUsers,
  FaCube,
  FaTools,
  FaFileInvoiceDollar,
  FaChartBar,
  FaCog,
  FaChevronLeft,
  FaChevronRight,
  FaTimes,
} from "react-icons/fa";

import styles from "./Sidebar.module.css";

const menu = [
  {
    name: "Dashboard",
    path: "/",
    icon: <FaHome />,
  },
  {
    name: "Clientes",
    path: "/clientes",
    icon: <FaUsers />,
  },
  {
    name: "Materiales",
    path: "/materiales",
    icon: <FaCube />,
  },
  {
    name: "Mano de Obra",
    path: "/mano-obra",
    icon: <FaUsers />,
  },
  {
    name: "Equipos",
    path: "/equipos",
    icon: <FaTools />,
  },
  {
    name: "Presupuestos",
    path: "/presupuestos",
    icon: <FaFileInvoiceDollar />,
  },
  {
    name: "Reportes",
    path: "/reportes",
    icon: <FaChartBar />,
  },
  {
    name: "Configuración",
    path: "/configuracion",
    icon: <FaCog />,
  },
];

function Sidebar({
  open,
  onClose,
}) {

  const [collapsed, setCollapsed] =
    useState(false);

  return (
    <>

      {open && (
        <div
          className={styles.overlay}
          onClick={onClose}
        />
      )}

      <aside
        className={`
        ${styles.sidebar}
        ${collapsed ? styles.collapsed : ""}
        ${open ? styles.open : ""}
        `}
      >

        <div className={styles.header}>

          {!collapsed && (
            <h2>ConstructPro</h2>
          )}

          <div className={styles.buttons}>

            <button
              onClick={() =>
                setCollapsed(!collapsed)
              }
              className={styles.iconButton}
            >
              {collapsed
                ? <FaChevronRight/>
                : <FaChevronLeft/>
              }
            </button>

            <button
              className={styles.close}
              onClick={onClose}
            >
              <FaTimes/>
            </button>

          </div>

        </div>

        <nav className={styles.menu}>

          {menu.map((item)=>(
            <NavLink

              key={item.path}

              to={item.path}

              onClick={onClose}

              className={({isActive})=>
                isActive
                ?`${styles.link} ${styles.active}`
                :styles.link
              }

            >

              <span className={styles.icon}>
                {item.icon}
              </span>

              {!collapsed && (
                <span>{item.name}</span>
              )}

            </NavLink>
          ))}

        </nav>

        {!collapsed && (
          <footer className={styles.footer}>
            ConstructPro v1.0
          </footer>
        )}

      </aside>

    </>
  );

}

export default Sidebar;