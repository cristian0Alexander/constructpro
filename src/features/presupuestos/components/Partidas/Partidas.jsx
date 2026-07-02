import Button from "../../../../ui/Button/Button";
import PartidaCard from "../PartidaCard/PartidaCard";
import styles from "./Partidas.module.css";

function Partidas({
  partidas,
  onAgregar,
}) {
  const dinero = (valor) =>
    `$${Number(valor || 0).toLocaleString("es-SV", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  return (
    <section className={styles.card}>

      <div className={styles.header}>

        <div>

          <h2>Partidas del Presupuesto</h2>

          <p>
            Agregue materiales, mano de obra y equipos que
            forman parte del presupuesto.
          </p>

        </div>

        <Button onClick={onAgregar}>
          + Agregar Partida
        </Button>

      </div>

      {partidas.length === 0 ? (

        <div className={styles.empty}>

          <h3>No hay partidas</h3>

          <p>
            Presione <strong>Agregar Partida</strong> para
            comenzar.
          </p>

        </div>

      ) : (

        <>

          <div className={styles.resume}>

            <span>
              Total de partidas:
              <strong> {partidas.length}</strong>
            </span>

            <span>
              Monto acumulado:
              <strong>
                {" "}
                {dinero(
                  partidas.reduce(
                    (suma, partida) =>
                      suma + (partida.total || 0),
                    0
                  )
                )}
              </strong>
            </span>

          </div>

          <div className={styles.list}>

            {partidas.map((partida, index) => (

              <PartidaCard
                key={partida.id}
                numero={index + 1}
                partida={partida}
              />

            ))}

          </div>

        </>

      )}

    </section>
  );
}

export default Partidas;