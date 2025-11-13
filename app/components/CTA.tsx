import styles from "../landingpage.module.css";

export default function CTA() {
  return (
    <section className={styles.cta}>
      <h2>Pronto para começar?</h2>
      <p>Crie sua conta e dê o primeiro passo rumo à aprovação.</p>
      <a href="#" className={styles.btnPrimary}>
        Quero ser aprovado!
      </a>
    </section>
  );
}
