import styles from "./Page.module.css";

function PageActions({ children }) {
  return (
    <div className={styles.pageActions}>
      {children}
    </div>
  );
}

export default PageActions;