import styles from "./IconButton.module.css";

function IconButton({
  icon,
  onClick,
 variant = "primary",
  title,
}) {
  return (
    <button
      className={`${styles.button} ${styles[variant]}`}
      onClick={onClick}
      title={title}
      type="button"
    >
      {icon}
    </button>
  );
}

export default IconButton;