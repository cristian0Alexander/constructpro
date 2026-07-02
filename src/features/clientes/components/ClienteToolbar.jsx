import SearchBar from "../../../ui/SearchBar/SearchBar";
import Button from "../../../ui/Button/Button";

import styles from "./ClienteToolbar.module.css";

function ClienteToolbar({
  buscar,
  setBuscar,
  onNuevo,
}) {
  return (
    <div className={styles.toolbar}>

      <div className={styles.search}>

        <SearchBar
          value={buscar}
          onChange={(e) =>
            setBuscar(e.target.value)
          }
          placeholder="Buscar cliente..."
        />

      </div>

      <Button
        onClick={onNuevo}
      >
        Nuevo Cliente
      </Button>

    </div>
  );
}

export default ClienteToolbar;