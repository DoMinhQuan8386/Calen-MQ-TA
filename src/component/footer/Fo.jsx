
import styles from './Footer.module.scss';

export default function Footer() {
  return (
    <footer className={styles.footer} id="contact">
      <div className={styles.footer__container}>
        <div className={styles.footer__top}>
          <div className={styles.footer__brand}>
            <a href="#" className={styles.footer__logo}>
              ◉ Calendly
            </a>
            <p>
              Scheduling made simple. Spend more time
              connecting and less time coordinating.
            </p>
          </div>

          <div className={styles.footer__column}>
            <h4>Product</h4>
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#benefits">Solutions</a>
          </div>

          <div className={styles.footer__column}>
            <h4>Resources</h4>
            <a href="#resources">FAQ</a>
            <a href="#features">Getting started</a>
            <a href="#benefits">About us</a>
          </div>

          <div className={styles.footer__column}>
            <h4>Contact</h4>
            <a href="mailto:hello@example.com">Email us</a>
            <a href="#contact">Support</a>
            <a href="#contact">Help center</a>
          </div>
        </div>

        <div className={styles.footer__bottom}>
          <p>© 2026 Calendly Clone. Educational project.</p>
          <div>
            <a href="#contact">Privacy</a>
            <a href="#contact">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
