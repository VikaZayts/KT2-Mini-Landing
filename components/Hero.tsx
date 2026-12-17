import styles from './Hero.module.css';
const tasks = [
  { title: 'Подготовить презентацию', status: 'Сегодня', done: true },
  { title: 'Обновить план проекта', status: 'В работе', done: false },
  { title: 'Записать новые идеи', status: 'Завтра', done: false },
];
export default function Hero() {
  return <section className={styles.hero} aria-labelledby="hero-title">
    <div className={styles.inner}>
      <div className={styles.copy}>
        <p className={styles.eyebrow}>ПЛАНИРОВАНИЕ БЕЗ СУЕТЫ</p>
        <h1 id="hero-title">Больше ясности.<br/> <em>Меньше хаоса.</em></h1>
        <p className={styles.description}>Собирайте задачи, расставляйте приоритеты и держите планы под контролем в одном удобном пространстве.</p>
        <div className={styles.actions}><a className={styles.primary} href="#preview">Посмотреть демо <span aria-hidden="true">→</span></a><a className={styles.secondary} href="#features">Узнать больше</a></div>
        <p className={styles.note}>Концепция продукта · статический учебный сайт</p>
      </div>
      <div className={styles.preview} id="preview" aria-label="Демонстрационный макет планировщика">
        <div className={styles.window}><span>Моё пространство</span><span className={styles.windowDots} aria-hidden="true">•••</span></div>
        <div className={styles.panel}>
          <p className={styles.small}>ОБЗОР ДНЯ</p><h2>Мои задачи</h2>
          <div className={styles.progressLabel}><span>Прогресс</span><strong>1 из 3</strong></div><div className={styles.track}><div /></div>
          <ul className={styles.tasks}>{tasks.map(task => <li key={task.title}><span className={task.done ? styles.done : styles.pending} aria-hidden="true">{task.done ? '✓' : ''}</span><span className={styles.taskTitle}>{task.title}</span><span className={styles.status}>{task.status}</span></li>)}</ul>
          <p className={styles.panelNote}>Демо-интерфейс, без сохранения данных</p>
        </div>
      </div>
    </div>
  </section>;
}
