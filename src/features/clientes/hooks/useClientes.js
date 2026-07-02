import { useContext } from "react";
import ClienteContext from "../context/ClienteContext";

function useClientes() {
  const context = useContext(ClienteContext);

  console.log("Context =", context);

  return context;
}

export default useClientes;