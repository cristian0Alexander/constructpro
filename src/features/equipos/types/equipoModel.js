export function crearEquipo() {
  return {
    id: crypto.randomUUID(),

    nombre: "",

    unidad: "Hora",

    precio: 0,
  };
}