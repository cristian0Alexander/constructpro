import { useEffect, useState } from "react";

import PresupuestoContext from "./PresupuestoContext";

import { crearPresupuesto } from "../types/presupuestoModel";
import { partidaVacia } from "../types/partidaModel";

import {
  agregarPresupuesto,
  actualizarPresupuesto,
  obtenerPresupuestoActivo,
  guardarPresupuestoActivo,
  obtenerPresupuestoPorId,
} from "../services/presupuestosStorage";

import { calcularPresupuesto } from "../utils/calcularPresupuestos";

function PresupuestoProvider({ children }) {

  const [presupuesto, setPresupuesto] = useState(() => {

    const idActivo = obtenerPresupuestoActivo();

    if (idActivo) {

      const presupuestoGuardado =
        obtenerPresupuestoPorId(idActivo);

      if (presupuestoGuardado) {
        return presupuestoGuardado;
      }

    }

    const nuevo = crearPresupuesto();

    agregarPresupuesto(nuevo);

    guardarPresupuestoActivo(
      nuevo.id
    );

    return nuevo;

  });

  useEffect(() => {

    const presupuestoCalculado =
      calcularPresupuesto(presupuesto);

    actualizarPresupuesto({

      ...presupuestoCalculado,

      updatedAt: new Date().toISOString(),

    });

  }, [presupuesto]);
  // ==========================
  // INFORMACIÓN GENERAL
  // ==========================

  const actualizarCampo = (e) => {

    const { name, value } = e.target;

    setPresupuesto((prev) => ({

      ...prev,

      [name]: value,

    }));

  };
    // ==========================
  // PARTIDAS
  // ==========================

  const agregarPartida = (datos) => {

    const nuevaPartida = {

      ...partidaVacia,

      id: crypto.randomUUID(),

      nombre: datos.nombre,

      descripcion: datos.descripcion,

    };

    setPresupuesto((prev) => ({

      ...prev,

      partidas: [

        ...prev.partidas,

        nuevaPartida,

      ],

    }));

  };



  const editarPartida = (
    partidaActualizada
  ) => {

    setPresupuesto((prev) => ({

      ...prev,

      partidas: prev.partidas.map((partida) =>

        partida.id === partidaActualizada.id
          ? {
              ...partida,
              ...partidaActualizada,
            }
          : partida

      ),

    }));

  };



  const eliminarPartida = (
    partidaId
  ) => {

    setPresupuesto((prev) => ({

      ...prev,

      partidas: prev.partidas.filter(

        (partida) =>
          partida.id !== partidaId

      ),

    }));

  };



  const duplicarPartida = (
    partidaId
  ) => {

    const original =
      presupuesto.partidas.find(

        (partida) =>
          partida.id === partidaId

      );

    if (!original) return;

    const copia = structuredClone(
      original
    );

    copia.id = crypto.randomUUID();

    copia.nombre =
      original.nombre + " (Copia)";

    copia.materiales =
      copia.materiales.map((m) => ({

        ...m,

        id: crypto.randomUUID(),

      }));

    copia.manoObra =
      copia.manoObra.map((m) => ({

        ...m,

        id: crypto.randomUUID(),

      }));

    copia.equipos =
      copia.equipos.map((e) => ({

        ...e,

        id: crypto.randomUUID(),

      }));

    setPresupuesto((prev) => ({

      ...prev,

      partidas: [

        ...prev.partidas,

        copia,

      ],

    }));

  };
    // ==========================
  // MATERIALES
  // ==========================

  const agregarMaterialAPartida = (
    partidaId,
    material,
    cantidad
  ) => {

    setPresupuesto((prev) => ({

      ...prev,

      partidas: prev.partidas.map((partida) => {

        if (partida.id !== partidaId) {
          return partida;
        }

        return {

          ...partida,

          materiales: [

            ...partida.materiales,

            {

              id: crypto.randomUUID(),

              materialId: material.id,

              nombre: material.nombre,

              unidad: material.unidad,

              cantidad,

              precio: material.precio,

            },

          ],

        };

      }),

    }));

  };



  const actualizarMaterialPartida = (
    partidaId,
    materialActualizado
  ) => {

    setPresupuesto((prev) => ({

      ...prev,

      partidas: prev.partidas.map((partida) => {

        if (partida.id !== partidaId) {
          return partida;
        }

        return {

          ...partida,

          materiales: partida.materiales.map((material) =>

            material.id === materialActualizado.id
              ? materialActualizado
              : material

          ),

        };

      }),

    }));

  };



  const eliminarMaterialPartida = (
    partidaId,
    materialId
  ) => {

    setPresupuesto((prev) => ({

      ...prev,

      partidas: prev.partidas.map((partida) => {

        if (partida.id !== partidaId) {
          return partida;
        }

        return {

          ...partida,

          materiales: partida.materiales.filter(

            (material) =>
              material.id !== materialId

          ),

        };

      }),

    }));

  };
    // ==========================
  // MANO DE OBRA
  // ==========================

  const agregarManoObraAPartida = (
    partidaId,
    trabajador
  ) => {

    setPresupuesto((prev) => ({

      ...prev,

      partidas: prev.partidas.map((partida) => {

        if (partida.id !== partidaId) {
          return partida;
        }

        return {

          ...partida,

          manoObra: [

            ...partida.manoObra,

            {

              id: crypto.randomUUID(),

              trabajadorId: trabajador.id,

              nombre: trabajador.nombre,

              unidad: trabajador.unidad,

              cantidad: Number(
                trabajador.cantidad ?? 1
              ),

              precio: Number(
                trabajador.precio ?? 0
              ),

            },

          ],

        };

      }),

    }));

  };



  const actualizarManoObraPartida = (
    partidaId,
    trabajadorActualizado
  ) => {

    setPresupuesto((prev) => ({

      ...prev,

      partidas: prev.partidas.map((partida) => {

        if (partida.id !== partidaId) {
          return partida;
        }

        return {

          ...partida,

          manoObra: partida.manoObra.map((trabajador) =>

            trabajador.id === trabajadorActualizado.id
              ? {
                  ...trabajador,
                  ...trabajadorActualizado,
                }
              : trabajador

          ),

        };

      }),

    }));

  };



  const eliminarManoObraPartida = (
    partidaId,
    trabajadorId
  ) => {

    setPresupuesto((prev) => ({

      ...prev,

      partidas: prev.partidas.map((partida) => {

        if (partida.id !== partidaId) {
          return partida;
        }

        return {

          ...partida,

          manoObra: partida.manoObra.filter(

            (trabajador) =>
              trabajador.id !== trabajadorId

          ),

        };

      }),

    }));

  };
    // ==========================
  // EQUIPOS
  // ==========================

  const agregarEquipoAPartida = (
    partidaId,
    equipo
  ) => {

    setPresupuesto((prev) => ({

      ...prev,

      partidas: prev.partidas.map((partida) => {

        if (partida.id !== partidaId) {
          return partida;
        }

        return {

          ...partida,

          equipos: [

            ...partida.equipos,

            {

              id: crypto.randomUUID(),

              equipoId: equipo.id,

              nombre: equipo.nombre,

              unidad: equipo.unidad,

              cantidad: Number(
                equipo.cantidad ?? 1
              ),

              precio: Number(
                equipo.precio ?? 0
              ),

            },

          ],

        };

      }),

    }));

  };



  const actualizarEquipoPartida = (
    partidaId,
    equipoActualizado
  ) => {

    setPresupuesto((prev) => ({

      ...prev,

      partidas: prev.partidas.map((partida) => {

        if (partida.id !== partidaId) {
          return partida;
        }

        return {

          ...partida,

          equipos: partida.equipos.map((equipo) =>

            equipo.id === equipoActualizado.id
              ? {
                  ...equipo,
                  ...equipoActualizado,
                }
              : equipo

          ),

        };

      }),

    }));

  };



  const eliminarEquipoPartida = (
    partidaId,
    equipoId
  ) => {

    setPresupuesto((prev) => ({

      ...prev,

      partidas: prev.partidas.map((partida) => {

        if (partida.id !== partidaId) {
          return partida;
        }

        return {

          ...partida,

          equipos: partida.equipos.filter(

            (equipo) =>
              equipo.id !== equipoId

          ),

        };

      }),

    }));

  };



  // ==========================
  // CONTEXT VALUE
  // ==========================

  const presupuestoCalculado =
    calcularPresupuesto(presupuesto);

  const value = {

    presupuesto: presupuestoCalculado,

    setPresupuesto,

    actualizarCampo,

    agregarPartida,
    editarPartida,
    eliminarPartida,
    duplicarPartida,

    agregarMaterialAPartida,
    actualizarMaterialPartida,
    eliminarMaterialPartida,

    agregarManoObraAPartida,
    actualizarManoObraPartida,
    eliminarManoObraPartida,

    agregarEquipoAPartida,
    actualizarEquipoPartida,
    eliminarEquipoPartida,

  };

  return (

    <PresupuestoContext.Provider value={value}>

      {children}

    </PresupuestoContext.Provider>

  );

}

export default PresupuestoProvider;