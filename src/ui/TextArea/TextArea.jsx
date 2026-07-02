import styles from "./Textarea.module.css";

function Textarea({
  label,
  name,
  value,
  onChange,
  rows = 4,
}) {
  return (
    <div className={styles.group}>
      {label && <label>{label}</label>}

      <textarea
        name={name}
        value={value}
        rows={rows}
        onChange={onChange}
      />
    </div>
  );
}

export default Textarea;