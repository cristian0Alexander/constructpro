import { useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

import MainLayout from "../layout/MainLayout/MainLayout";
import usePresupuesto from "../features/presupuestos/hooks/usePresupuesto";

import "./PresupuestoPreview.css";

function PresupuestoPreview() {
  const { presupuesto } = usePresupuesto();

  const pdfRef = useRef();

  const total = presupuesto.partidas.reduce(
    (suma, partida) => suma + (partida.total || 0),
    0
  );

  const descargarPDF = async () => {
    const canvas = await html2canvas(pdfRef.current, {
      scale: 2,
    });

    const img = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");

    const width = 210;
    const height =
      (canvas.height * width) / canvas.width;

    pdf.addImage(
      img,
      "PNG",
      0,
      0,
      width,
      height
    );

    pdf.save(
      `${presupuesto.proyecto || "Presupuesto"}.pdf`
    );
  };

  return (
    <MainLayout>
      <div className="preview-toolbar">

        <button onClick={() => window.print()}>
          🖨 Imprimir
        </button>

        <button onClick={descargarPDF}>
          📄 Descargar PDF
        </button>

      </div>

      <div className="paper" ref={pdfRef}>

        <header>

          <h1>CONSTRUCTPRO</h1>

          <h2>Presupuesto de Construcción</h2>

        </header>

        <section className="info">

          <div>
            <strong>Cliente</strong>
            <p>{presupuesto.clienteNombre || "-"}</p>
          </div>

          <div>
            <strong>Proyecto</strong>
            <p>{presupuesto.proyecto || "-"}</p>
          </div>

          <div>
            <strong>Fecha</strong>
            <p>{presupuesto.fecha || "-"}</p>
          </div>

          <div>
            <strong>Estado</strong>
            <p>{presupuesto.estado || "Borrador"}</p>
          </div>

        </section>

        <table>

          <thead>

            <tr>
              <th>#</th>
              <th>Partida</th>
              <th>Total</th>
            </tr>

          </thead>

          <tbody>

            {presupuesto.partidas.map(
              (partida, index) => (
                <tr key={partida.id}>
                  <td>{index + 1}</td>
                  <td>{partida.nombre}</td>
                  <td>
                    $
                    {Number(
                      partida.total || 0
                    ).toLocaleString()}
                  </td>
                </tr>
              )
            )}

          </tbody>

        </table>

        <div className="total">

          <span>Total General</span>

          <h2>
            $
            {total.toLocaleString()}
          </h2>

        </div>

      </div>
    </MainLayout>
  );
}

export default PresupuestoPreview;