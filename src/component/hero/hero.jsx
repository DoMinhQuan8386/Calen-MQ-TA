
import styles from './Hero.module.scss';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.hero__container}>
        <div className={styles.hero__content}>
          <span className={styles.hero__label}>
            SCHEDULING MADE SIMPLE
          </span>

          <h1 className={styles.hero__title}>
            Scheduling automation
            <span> for everyone.</span>
          </h1>

          <p className={styles.hero__description}>
            Spend less time scheduling and more time doing
            the work that matters. Make every meeting easier
            with smart scheduling.
          </p>

          <div className={styles.hero__actions}>
            <a href="#pricing" className={styles.hero__button}>
              Get started free →
            </a>

            <a href="#features" className={styles.hero__link}>
              Explore features
            </a>
          </div>

          <p className={styles.hero__note}>
            No credit card required · Free to get started
          </p>
        </div>

        <div className={styles.hero__visual}>
          <div className={styles.hero__card}>
            <div className={styles.hero__cardHeader}>
              <div>
                <span className={styles.hero__avatar}>Q</span>
                <strong>Meeting with Quân</strong>
              </div>
              <span>•••</span>
            </div>

            <h3>Select a date and time</h3>

            <div className={styles.hero__calendar}>
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                <span key={day}>{day}</span>
              ))}

              {Array.from({ length: 28 }, (_, i) => (
                <button
                  key={i}
                  className={i === 16 ? styles['hero__day--active'] : ''}
                >
                  {i + 1}
                </button>
              ))}
            </div>

            <div className={styles.hero__meeting}>
              <span>Available time</span>
              <button>09:00 AM</button>
              <button>10:30 AM</button>
              <button>02:00 PM</button>
            </div>
          </div>

          <div className={styles.hero__floating}>
            <span>✓</span>
            Meeting scheduled!
          </div>
        </div>
      </div>
    </section>
  );
}
