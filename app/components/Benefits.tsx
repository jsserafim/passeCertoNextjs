import React from "react";
import styles from "../landingpage.module.css";

export default function Benefits() {
  return (
    <section className={styles.features}>
      <div className={styles.featureItem}>
        <div className={styles.icon}>📚</div>
        <h2>Banco de Questões</h2>
        <p>
          Acesse um vasto acervo de questões de exames anteriores, tudo em um só
          lugar.
        </p>
      </div>

      <div className={styles.featureItem}>
        <div className={styles.icon}>📊</div>
        <h2>Análise de Desempenho</h2>
        <p>
          Nossas estatísticas detalhadas mostram seus pontos fortes e fracos
          para otimizar seus estudos.
        </p>
      </div>

      <div className={styles.featureItem}>
        <div className={styles.icon}>💰</div>
        <h2>Planos Flexíveis</h2>
        <p>
          Escolha o plano que melhor se adapta às suas necessidades e acelere
          sua preparação.
        </p>
      </div>
    </section>
  );
}
