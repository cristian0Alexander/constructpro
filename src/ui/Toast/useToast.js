import { useContext } from "react";
import ToastContext from "./ToastContext";

function useToast() {
  const ctx = useContext(ToastContext);

  console.log("ToastContext:", ctx);

  return ctx;
}

export default useToast;