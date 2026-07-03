import styles from './Footer.module.scss';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.note}>
          Made slowly, in small batches.
          <span className={styles.signoff}> — nua</span>
        </p>
        <hr className={styles.rule} />
        <p className={styles.fine}>Prices in ₹ · Ships across India</p>
      </div>
    </footer>
  );
}
