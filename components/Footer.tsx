import styles from './Footer.module.css';
export default function Footer() {
  return <footer className={styles.footer} id="contact"><div className={styles.inner}><div><a className={styles.brand} href="#top">Planora.</a><p>© 2026 Planora. Учебная концепция, не действующий сервис.</p></div><nav aria-label="Ссылки в подвале"><a href="#features">Возможности</a><a href="#preview">Демо</a><a href="#top">Наверх ↑</a></nav></div></footer>;
}
