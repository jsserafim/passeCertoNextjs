"use client";
import { useState, useEffect } from "react";
import styles from "../landingpage.module.css";

export default function Header() {
  const [darkMode, setDarkMode] = useState(false);

  // Carrega o tema salvo no localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setDarkMode(true);
      document.body.classList.add(styles.dark);
    }
  }, []);

  // Alterna o modo escuro
  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);

    if (newMode) {
      document.body.classList.add(styles.dark);
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove(styles.dark);
      localStorage.setItem("theme", "light");
    }
  };

  return (
    <header className={styles.header}>
      {/* Logotipo */}
      <div className={styles.logo}>
        <img
          src="https://passecerto.site/static/logo-bar.png"
          alt="Logo Passe Certo"
          height="40"
        />
      </div>

      {/* Botões + seletor de tema */}
      <div className={styles.buttons}>
        <a href="#" className={styles.btnOutline}>
          Entrar
        </a>
        <a href="#" className={styles.btnPrimary}>
          Cadastrar
        </a>

        {/* Seletor de tema */}
        <div
          className={`${styles.toggleSwitch} ${darkMode ? styles.active : ""}`}
          onClick={toggleDarkMode}
          title={darkMode ? "Modo claro" : "Modo escuro"}
        >
          <div className={styles.switchCircle}></div>
        </div>
      </div>
    </header>
  );
}
