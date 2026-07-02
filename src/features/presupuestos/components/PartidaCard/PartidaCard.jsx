import { useState } from "react";

import Button from "../../../../ui/Button/Button";

import MaterialesPartida from "../MaterialesPartida/MaterialesPartida";
import ManoObraPartida from "../ManoObraPartida/ManoObraPartida";
import EquiposPartida from "../EquiposPartida/EquiposPartida";

import AgregarMaterialModal from "../AgregarMaterialModal/AgregarMaterialModal";
import AgregarManoObraModal from "../AgregarManoObraModal/AgregarManoObraModal";
import AgregarEquipoModal from "../AgregarEquipoModal/AgregarEquipoModal";

import usePresupuesto from "../../hooks/usePresupuesto";
import { calcularTotalPartida } from "../../utils/calculos";

import styles from "./PartidaCard.module.css";

function PartidaCard({ partida }) {
  const [mostrarMateriales, setMostrarMateriales] =
    useState(false);

  const [mostrarManoObra, setMostrarManoObra] =
    useState(false);

  const [mostrarEquipos, setMostrarEquipos] =
    useState(false);

  const [expandida, setExpandida] =
    useState(true);

  const [editando, setEditando] =
    useState(false);

  const [nombre, setNombre] =
    useState(partida.nombre);

  const [descripcion, setDescripcion] =
    useState(partida.descripcion);

  const {
    agregarMaterialAPartida,
    eliminarMaterialPartida,
    actualizarMaterialPartida,

    agregarManoObraAPartida,
    eliminarManoObraPartida,
    actualizarManoObraPartida,

    agregarEquipoAPartida,
    eliminarEquipoPartida,
    actualizarEquipoPartida,

    editarPartida,
    eliminarPartida,
    duplicarPartida,
  } = usePresupuesto();

  const totalPartida =
    calcularTotalPartida(partida);

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div style={{ flex: 1 }}>
          {editando ? (
            <>
              <input
                className={styles.titleInput}
                value={nombre}
                onChange={(e) =>
                  setNombre(e.target.value)
                }
              />

              <textarea
                className={styles.descriptionInput}
                value={descripcion}
                onChange={(e) =>
                  setDescripcion(e.target.value)
                }
              />

              <div
                style={{
                  display: "flex",
                  gap: 10,
                  marginTop: 12,
                }}
              >
                <Button
                  onClick={() => {
                    editarPartida({
                      ...partida,
                      nombre,
                      descripcion,
                    });

                    setEditando(false);
                  }}
                >
                  Guardar
                </Button>

                <Button
                  variant="secondary"
                  onClick={() => {
                    setNombre(
                      partida.nombre
                    );

                    setDescripcion(
                      partida.descripcion
                    );

                    setEditando(false);
                  }}
                >
                  Cancelar
                </Button>
              </div>
            </>
          ) : (
            <>
              <h3
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  cursor: "pointer",
                }}
                onClick={() =>
                  setExpandida(!expandida)
                }
              >
                {expandida ? "▼" : "▶"}

                {partida.nombre}
              </h3>

              {partida.descripcion && (
                <p>{partida.descripcion}</p>
              )}
              <div className={styles.resume}>

    <span>
        Materiales:
        <strong>
            {partida.materiales.length}
        </strong>
    </span>

    <span>
        Mano de obra:
        <strong>
            {partida.manoObra.length}
        </strong>
    </span>

    <span>
        Equipos:
        <strong>
            {partida.equipos.length}
        </strong>
    </span>

</div>
            </>
          )}
        </div>

        <div
          style={{
            minWidth: 230,
            textAlign: "right",
          }}
        >
          <div className={styles.total}>
            $
            {totalPartida.toFixed(2)}
          </div>

          <div
            style={{
              marginTop: 15,
              display: "flex",
              justifyContent:
                "flex-end",
              flexWrap: "wrap",
              gap: 8,
            }}
          >
            <Button
              variant="secondary"
              onClick={() =>
                setEditando(true)
              }
            >
              ✏ Editar
            </Button>

            <Button
              variant="secondary"
              onClick={() =>
                duplicarPartida(
                  partida.id
                )
              }
            >
              📄 Duplicar
            </Button>

            <Button
              variant="danger"
              onClick={() => {
                if (
                  window.confirm(
                    "¿Eliminar esta partida?"
                  )
                ) {
                  eliminarPartida(
                    partida.id
                  );
                }
              }}
            >
              🗑 Eliminar
            </Button>
          </div>
        </div>
      </div>

      {expandida && (
        <>
          <div className={styles.actions}>
            <Button
              variant="secondary"
              onClick={() =>
                setMostrarMateriales(
                  true
                )
              }
            >
              + Agregar Material
            </Button>

            <Button
              variant="secondary"
              onClick={() =>
                setMostrarManoObra(
                  true
                )
              }
            >
              + Mano de Obra
            </Button>

            <Button
              variant="secondary"
              onClick={() =>
                setMostrarEquipos(
                  true
                )
              }
            >
              + Equipo
            </Button>
          </div>

          <MaterialesPartida
            materiales={
              partida.materiales
            }
            onAgregar={() =>
              setMostrarMateriales(
                true
              )
            }
            onEliminar={(
              materialId
            ) =>
              eliminarMaterialPartida(
                partida.id,
                materialId
              )
            }
            onActualizar={(
              material
            ) =>
              actualizarMaterialPartida(
                partida.id,
                material
              )
            }
          />

          <ManoObraPartida
            manoObra={
              partida.manoObra
            }
            onAgregar={() =>
              setMostrarManoObra(
                true
              )
            }
            onEliminar={(
              trabajadorId
            ) =>
              eliminarManoObraPartida(
                partida.id,
                trabajadorId
              )
            }
            onActualizar={(
              trabajador
            ) =>
              actualizarManoObraPartida(
                partida.id,
                trabajador
              )
            }
          />

          <EquiposPartida
            equipos={partida.equipos}
            onAgregar={() =>
              setMostrarEquipos(
                true
              )
            }
            onEliminar={(
              equipoId
            ) =>
              eliminarEquipoPartida(
                partida.id,
                equipoId
              )
            }
            onActualizar={(
              equipo
            ) =>
              actualizarEquipoPartida(
                partida.id,
                equipo
              )
            }
          />

          <AgregarMaterialModal
            isOpen={
              mostrarMateriales
            }
            onClose={() =>
              setMostrarMateriales(
                false
              )
            }
            onGuardar={(
              material,
              cantidad
            ) => {
              agregarMaterialAPartida(
                partida.id,
                material,
                cantidad
              );

              setMostrarMateriales(
                false
              );
            }}
          />

          <AgregarManoObraModal
            isOpen={
              mostrarManoObra
            }
            onClose={() =>
              setMostrarManoObra(
                false
              )
            }
            onGuardar={(
              trabajador,
              cantidad
            ) => {
              agregarManoObraAPartida(
                partida.id,
                {
                  ...trabajador,
                  cantidad,
                }
              );

              setMostrarManoObra(
                false
              );
            }}
          />

          <AgregarEquipoModal
            isOpen={
              mostrarEquipos
            }
            onClose={() =>
              setMostrarEquipos(
                false
              )
            }
            onGuardar={(
              equipo
            ) => {
              agregarEquipoAPartida(
                partida.id,
                equipo
              );

              setMostrarEquipos(
                false
              );
            }}
          />
        </>
      )}
      <div className={styles.totalBox}>

    <span>Total Partida</span>

    <h2>

        ${totalPartida.toLocaleString()}

    </h2>

</div>
    </div>
    
  );
}

export default PartidaCard;

