import Input from "../../../ui/Input/Input";

import useConfiguracion from "../hooks/useConfiguracion";

import styles from "./ConfiguracionFinanciera.module.css";

function ConfiguracionFinanciera() {
  const {
    configuracion,
    actualizarCampo,
  } = useConfiguracion();

  return (
    <div className={styles.card}>
      <h2>
        Configuración Financiera
      </h2>

      <div className={styles.grid}>
        <Input
          label="Empresa"
          name="empresa"
          value={configuracion.empresa}
          onChange={actualizarCampo}
        />

        <Input
          label="Moneda"
          name="moneda"
          value={configuracion.moneda}
          onChange={actualizarCampo}
        />

        <Input
          label="IVA (%)"
          type="number"
          name="iva"
          value={configuracion.iva}
          onChange={actualizarCampo}
        />

        <Input
          label="Administración (%)"
          type="number"
          name="administracion"
          value={configuracion.administracion}
          onChange={actualizarCampo}
        />

        <Input
          label="Imprevistos (%)"
          type="number"
          name="imprevistos"
          value={configuracion.imprevistos}
          onChange={actualizarCampo}
        />

        <Input
          label="Utilidad (%)"
          type="number"
          name="utilidad"
          value={configuracion.utilidad}
          onChange={actualizarCampo}
        />

        <Input
          label="Decimales"
          type="number"
          name="decimales"
          value={configuracion.decimales}
          onChange={actualizarCampo}
        />
      </div>
    </div>
  );
}

export default ConfiguracionFinanciera;