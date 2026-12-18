
import styles from './Benefits.module.scss';

const benefits = [
  {
    number: '01',
    title: 'Work smarter',
    description: 'Reduce manual scheduling and spend more time on important tasks.'
  },
  {
    number: '02',
    title: 'Stay organized',
    description: 'Keep your meetings and availability organized in one place.'
  },
  {
    number: '03',
    title: 'Build better connections',
    description: 'Create a smooth and professional booking experience for everyone.'
  }
];

export default function Benefits() {
  return (
    <section className={styles.benefits} id="benefits">
      <div className={styles.benefits__container}>
        <div className={styles.benefits__intro}>
          <span>WHY CHOOSE US</span>
          <h2>Make every meeting count</h2>
          <p>
            Spend less time coordinating and more time
            connecting with the people who matter.
          </p>
        </div>

        <div className={styles.benefits__list}>
          {benefits.map(item => (
            <article className={styles.benefits__item} key={item.number}>
              <span>{item.number}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
