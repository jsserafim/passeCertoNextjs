import styles from "../landingpage.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <h1>O caminho mais curto para a sua aprovação</h1>
      <p>
        Estude com milhares de questões de provas passadas, acompanhe seu
        desempenho e garanta a sua vaga.
      </p>
      <a href="#" className={styles.btnPrimary}>
        Comece a praticar agora!
      </a>
    </section>
  );
}
