import {
  FaBars,
  FaBell,
  FaSearch,
  FaUserCircle,
} from "react-icons/fa";

import styles from "./Navbar.module.css";

function Navbar({
  onMenuClick,
}) {
  return (
    <header className={styles.navbar}>

      <div className={styles.left}>

        <button
          className={styles.menuButton}
          onClick={onMenuClick}
        >
          <FaBars />
        </button>

        <h2 className={styles.logo}>
          ConstructPro
        </h2>

      </div>

      <div className={styles.search}>

        <FaSearch />

        <input
          type="text"
          placeholder="Buscar..."
        />

      </div>

      <div className={styles.right}>

        <button className={styles.iconButton}>
          <FaBell />
        </button>

        <button className={styles.profile}>

          <FaUserCircle />

          <span>Administrador</span>

        </button>

      </div>

    </header>
  );
}

export default Navbar;