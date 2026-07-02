import styles from "./Page.module.css";

function PageContent({ children }) {
  return (
    <div className={styles.content}>
      {children}
    </div>
  );
}

export default PageContent;