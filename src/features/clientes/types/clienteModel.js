export const clienteVacio = {
  id: "",

  tipoPersona: "Natural",

  nombre: "",

  empresa: "",

  dui: "",

  nit: "",

  telefono: "",

  correo: "",

  direccion: "",

  observaciones: "",

  estado: "Activo",

  createdAt: "",

  updatedAt: "",
};

export const crearCliente = () => ({
  ...clienteVacio,

  id: crypto.randomUUID(),

  createdAt: new Date().toISOString(),

  updatedAt: new Date().toISOString(),
});