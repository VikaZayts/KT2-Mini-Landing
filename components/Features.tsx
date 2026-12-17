import styles from './Features.module.css';
interface Feature { number: string; title: string; text: string; icon: string; }
const features: Feature[] = [
  { number: '01', title: 'Задачи в одном месте', text: 'Разделяйте большие планы на небольшие шаги и не теряйте важные детали.', icon: '✓' },
  { number: '02', title: 'Понятные приоритеты', text: 'Выделяйте главное, чтобы принимать решения и двигаться в своём темпе.', icon: '↗' },
  { number: '03', title: 'Видимый прогресс', text: 'Следите за выполненными задачами и замечайте даже небольшие достижения.', icon: '◔' },
];
export default function Features() {
  return <section className={styles.section} id="features" aria-labelledby="features-title">
    <div className={styles.heading}><p>ВОЗМОЖНОСТИ</p><h2 id="features-title">Всё важное — под рукой</h2><p>Три идеи для спокойной и продуктивной работы.</p></div>
    <div className={styles.grid}>{features.map(feature => <article className={styles.card} key={feature.number}><div className={styles.top}><span className={styles.icon} aria-hidden="true">{feature.icon}</span><span className={styles.number}>{feature.number}</span></div><h3>{feature.title}</h3><p>{feature.text}</p></article>)}</div>
  </section>;
}
