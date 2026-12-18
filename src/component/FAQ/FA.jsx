
import { useState } from 'react';
import styles from './FAQ.module.scss';

const questions = [
  {
    question: 'What is Calendly?',
    answer: 'Calendly is a scheduling platform that helps people book meetings without back-and-forth emails.'
  },
  {
    question: 'Is there a free plan?',
    answer: 'Yes. You can start with a free plan and explore basic scheduling features.'
  },
  {
    question: 'Can I connect my calendar?',
    answer: 'Calendar integrations help you manage availability and avoid scheduling conflicts.'
  },
  {
    question: 'Can I use it on my phone?',
    answer: 'Yes. The website is designed to work across desktop, tablet and mobile devices.'
  },
  {
    question: 'Can teams use the platform?',
    answer: 'Yes. Teams can coordinate availability and organize meetings together.'
  }
];

export default function FAQ() {
  const [active, setActive] = useState(0);

  return (
    <section className={styles.faq} id="resources">
      <div className={styles.faq__container}>
        <div className={styles.faq__heading}>
          <span>FAQ</span>
          <h2>Frequently asked questions</h2>
          <p>Everything you need to know about scheduling.</p>
        </div>

        <div className={styles.faq__list}>
          {questions.map((item, index) => (
            <article className={styles.faq__item} key={item.question}>
              <button
                className={styles.faq__question}
                onClick={() => setActive(active === index ? -1 : index)}
                aria-expanded={active === index}
              >
                {item.question}
                <span>{active === index ? '−' : '+'}</span>
              </button>

              {active === index && (
                <p className={styles.faq__answer}>{item.answer}</p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
