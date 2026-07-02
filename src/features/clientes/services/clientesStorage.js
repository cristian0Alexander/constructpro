const STORAGE_KEY = "construct_clientes";

// ===========================
// Obtener todos los clientes
// ===========================
export const obtenerClientes = () => {
  const data = localStorage.getItem(STORAGE_KEY);

  return data ? JSON.parse(data) : [];
};

// ===========================
// Guardar lista completa
// ===========================
export const guardarClientes = (clientes) => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(clientes)
  );
};

// ===========================
// Agregar cliente
// ===========================
export const agregarCliente = (cliente) => {
  const clientes = obtenerClientes();

  clientes.push(cliente);

  guardarClientes(clientes);
};

// ===========================
// Actualizar cliente
// ===========================
export const actualizarCliente = (clienteActualizado) => {
  const clientes = obtenerClientes();

  const nuevosClientes = clientes.map((cliente) =>
    cliente.id === clienteActualizado.id
      ? {
          ...clienteActualizado,
          updatedAt: new Date().toISOString(),
        }
      : cliente
  );

  guardarClientes(nuevosClientes);
};

// ===========================
// Eliminar cliente
// ===========================
export const eliminarCliente = (clienteId) => {
  const clientes = obtenerClientes();

  guardarClientes(
    clientes.filter(
      (cliente) => cliente.id !== clienteId
    )
  );
};

// ===========================
// Obtener por ID
// ===========================
export const obtenerClientePorId = (id) => {
  return obtenerClientes().find(
    (cliente) => cliente.id === id
  );
};