export const crearPresupuesto = () => ({
  id: crypto.randomUUID(),

  clienteId: "",

  proyecto: "",

  ubicacion: "",

  fecha: new Date().toISOString().split("T")[0],

  observaciones: "",

  partidas: [],

  administracion: 12,

  imprevistos: 3,

  utilidad: 8,

  iva: 13,

  estado: "Borrador",

  createdAt: new Date().toISOString(),

  updatedAt: new Date().toISOString(),
});