
import styles from './Features.module.scss';

const features = [
  {
    icon: '📅',
    title: 'Easy scheduling',
    description: 'Let people choose a time that works for everyone without endless emails.'
  },
  {
    icon: '⚡',
    title: 'Save valuable time',
    description: 'Automate repetitive scheduling tasks and focus on meaningful work.'
  },
  {
    icon: '🔗',
    title: 'Connect your tools',
    description: 'Bring your calendar and favorite work applications together.'
  },
  {
    icon: '🌍',
    title: 'Meet from anywhere',
    description: 'Coordinate meetings across different locations and time zones.'
  }
];

export default function Features() {
  return (
    <section className={styles.features} id="features">
      <div className={styles.features__container}>
        <div className={styles.features__heading}>
          <span>OUR FEATURES</span>
          <h2>Everything you need to make scheduling easier</h2>
          <p>Simple tools to make every meeting more productive.</p>
        </div>

        <div className={styles.features__grid}>
          {features.map(feature => (
            <article className={styles.features__card} key={feature.title}>
              <div className={styles.features__icon}>{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <a href="#benefits">Learn more →</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
