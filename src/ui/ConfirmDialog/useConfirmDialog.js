import { useContext } from "react";
import ConfirmDialogContext from "./ConfirmDialogContext";

function useConfirmDialog() {
  return useContext(ConfirmDialogContext);
}

export default useConfirmDialog;