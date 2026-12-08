import Link from 'next/link';
import styles from '../app/homepage-preview/preview.module.css';

export default function CraftureProductPreview({ name, type, title, description, steps, closing, children }) {
  return (
    <div className={styles.site}>
      <main className={styles.productPage}><div className={styles.wrap}>
        <Link className={styles.back} href="/homepage-preview#products">Back to Crafture products</Link>
        <div className={styles.split}>
          <div><p className={styles.eyebrow}>{type}</p><h1>{name}</h1><h2>{title}</h2><p className={styles.lead}>{description}</p></div>
          <div className={styles.insight}><span className={styles.sample}>Product preview</span><dl>{steps.map(([label, text]) => <div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}</dl></div>
        </div>
        {children}
        <section className={styles.section}><div className={styles.offer}><h3>How to get started</h3><p>{closing}</p><p className={styles.note}>This is a draft product page. Live actions are not enabled in this preview.</p></div></section>
      </div></main>
    </div>
  );
}
