import styles from "./Hero.module.css";

// عنوان صفحهٔ لیست
export default function Hero() {
  return (
    <section className={styles.hero}>
      <h1 className={styles.title}>Contacts</h1>
    </section>
  );
}
