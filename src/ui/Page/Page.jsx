import styles from "./Page.module.css";

function Page({ children }) {
  return (
    <section className={styles.page}>
      {children}
    </section>
  );
}

export default Page;