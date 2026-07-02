export function crearTrabajador() {
  return {
    id: crypto.randomUUID(),

    nombre: "",

    unidad: "Jornal",

    precio: 0,
  };
}