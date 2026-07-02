import Button from "../../../../ui/Button/Button";

function ViewToggle({
  vista,
  onCambiarVista,
}) {
  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
      }}
    >
      <Button
        variant={
          vista === "cards"
            ? "primary"
            : "secondary"
        }
        onClick={() =>
          onCambiarVista("cards")
        }
      >
        🗂 Tarjetas
      </Button>

      <Button
        variant={
          vista === "table"
            ? "primary"
            : "secondary"
        }
        onClick={() =>
          onCambiarVista("table")
        }
      >
        📋 Tabla
      </Button>
    </div>
  );
}

export default ViewToggle;