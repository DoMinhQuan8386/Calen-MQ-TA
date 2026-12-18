
import styles from './Testimonials.module.scss';

const reviews = [
  {
    name: 'Alex Morgan',
    role: 'Product Manager',
    avatar: 'A',
    review: 'Scheduling meetings has become much easier. Our team saves time every week.'
  },
  {
    name: 'Sarah Johnson',
    role: 'Marketing Director',
    avatar: 'S',
    review: 'A simple and professional way to manage appointments with our clients.'
  },
  {
    name: 'David Lee',
    role: 'Business Owner',
    avatar: 'D',
    review: 'The booking experience is smooth and helps us stay organized.'
  }
];

export default function Testimonials() {
  return (
    <section className={styles.testimonials}>
      <div className={styles.testimonials__container}>
        <div className={styles.testimonials__heading}>
          <span>TESTIMONIALS</span>
          <h2>Loved by teams everywhere</h2>
          <p>See how better scheduling makes a difference.</p>
        </div>

        <div className={styles.testimonials__grid}>
          {reviews.map(review => (
            <article className={styles.testimonials__card} key={review.name}>
              <div className={styles.testimonials__stars}>★★★★★</div>
              <p className={styles.testimonials__review}>
                "{review.review}"
              </p>

              <div className={styles.testimonials__user}>
                <div>{review.avatar}</div>
                <section>
                  <h4>{review.name}</h4>
                  <span>{review.role}</span>
                </section>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
