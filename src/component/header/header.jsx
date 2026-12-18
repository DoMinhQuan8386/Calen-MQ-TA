
import { useState } from 'react';
import styles from './Header.module.scss';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.header__container}>
        <a href="#" className={styles.header__logo}>
          <span>◉</span> Calendly
        </a>

        <button
          className={styles.header__toggle}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <nav className={`${styles.header__nav} ${
          menuOpen ? styles['header__nav--open'] : ''
        }`}>
          <a href="#features" onClick={() => setMenuOpen(false)}>Product</a>
          <a href="#benefits" onClick={() => setMenuOpen(false)}>Solutions</a>
          <a href="#pricing" onClick={() => setMenuOpen(false)}>Pricing</a>
          <a href="#resources" onClick={() => setMenuOpen(false)}>Resources</a>
        </nav>

        <div className={styles.header__actions}>
          <a href="#contact">Log in</a>
          <a href="#pricing" className={styles.header__button}>
            Get started
          </a>
        </div>
      </div>
    </header>
  );
}
