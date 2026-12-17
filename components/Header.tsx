import styles from './Header.module.css';
export default function Header() {
  return <header className={styles.header} id="top">
    <a className={styles.brand} href="#top" aria-label="Planora — главная"><span aria-hidden="true">P</span>Planora<span className={styles.dot}>.</span></a>
    <nav aria-label="Основная навигация" className={styles.nav}><a href="#features">Возможности</a><a href="#preview">Интерфейс</a><a href="#contact">О проекте</a></nav>
    <a className={styles.cta} href="#preview">Смотреть демо</a>
  </header>;
}
