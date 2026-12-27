import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <h1 className={styles.title}>
        Contact <span>Manager</span> App
      </h1>
      <p className={styles.text}>
        Mobile-first contact manager with Flux-style state, validated forms and
        a REST API.
      </p>
    </section>
  );
}
