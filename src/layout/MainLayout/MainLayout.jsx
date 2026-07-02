import { useState } from "react";

import Navbar from "../Navbar/Navbar";
import Sidebar from "../Sidebar/Sidebar";

import styles from "./MainLayout.module.css";

function MainLayout({ children }) {

  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  return (

    <div className={styles.layout}>

      <Sidebar

        open={sidebarOpen}

        onClose={() => setSidebarOpen(false)}

      />

      <div className={styles.content}>

        <Navbar

          onMenuClick={() =>
            setSidebarOpen(true)
          }

        />

        <main className={styles.main}>

          <div className={styles.container}>

            {children}

          </div>

        </main>

      </div>

    </div>

  );

}

export default MainLayout;