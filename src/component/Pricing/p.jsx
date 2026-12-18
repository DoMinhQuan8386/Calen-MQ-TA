
import { useState } from 'react';
import styles from './Pricing.module.scss';

const plans = [
  {
    name: 'Free',
    price: '$0',
    description: 'For individuals getting started.',
    features: ['1 event type', 'Connect 1 calendar', 'Basic scheduling'],
    featured: false
  },
  {
    name: 'Standard',
    price: '$12',
    description: 'For professionals and growing teams.',
    features: ['Unlimited event types', 'Multiple calendars', 'Automated reminders', 'Team scheduling'],
    featured: true
  },
  {
    name: 'Teams',
    price: '$20',
    description: 'For teams that work together.',
    features: ['Everything in Standard', 'Advanced integrations', 'Team analytics', 'Priority support'],
    featured: false
  }
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section className={styles.pricing} id="pricing">
      <div className={styles.pricing__container}>
        <div className={styles.pricing__heading}>
          <span>OUR PRICING</span>
          <h2>Plans that grow with you</h2>
          <p>Choose the plan that works best for your needs.</p>

          <div className={styles.pricing__toggle}>
            <button
              className={!yearly ? styles['pricing__toggle--active'] : ''}
              onClick={() => setYearly(false)}
            >
              Monthly
            </button>

            <button
              className={yearly ? styles['pricing__toggle--active'] : ''}
              onClick={() => setYearly(true)}
            >
              Yearly
            </button>
          </div>
        </div>

        <div className={styles.pricing__grid}>
          {plans.map(plan => (
            <article
              key={plan.name}
              className={`${styles.pricing__card} ${
                plan.featured ? styles['pricing__card--featured'] : ''
              }`}
            >
              {plan.featured && <span className={styles.pricing__badge}>POPULAR</span>}

              <h3>{plan.name}</h3>
              <p>{plan.description}</p>

              <div className={styles.pricing__price}>
                {plan.name === 'Free' ? '$0' : yearly
                  ? `$${Number(plan.price.slice(1)) * 10}`
                  : plan.price}
                <small>/ user / month</small>
              </div>

              <a href="#contact" className={styles.pricing__button}>
                Get started
              </a>

              <ul>
                {plan.features.map(feature => (
                  <li key={feature}>✓ {feature}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
